import { test } from "node:test";
import assert from "node:assert/strict";
import { createBalduCoreRelay } from "../lib/balducore-email-relay.ts";

const secret = "a".repeat(43);
const environment = {
  BALDUCORE_EMAIL_RELAY_SECRET: secret,
  SMTP_USER: "sender@example.test",
  SMTP_PASSWORD: "test-password",
};
const payload = {
  to: ["student@example.test"],
  subject: "Convite",
  text: "Link de teste",
};
const request = (body = payload, headers = {}) =>
  new Request("https://relay.example.test/api/email/balducore", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${secret}`,
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
function setup(env = environment, send = async () => true) {
  const calls = [];
  return {
    calls,
    handle: createBalduCoreRelay({
      environment: () => env,
      send: async (...args) => {
        calls.push(args);
        return send(...args);
      },
    }),
  };
}
test("rejects unauthenticated request before consuming its body", async () => {
  const { handle, calls } = setup();
  const req = request(payload, { authorization: "Bearer invalid" });
  assert.equal((await handle(req)).status, 401);
  assert.equal(req.bodyUsed, false);
  assert.equal(calls.length, 0);
});
test("missing dedicated secret never falls back to Liora secret", async () => {
  const { handle, calls } = setup({
    ...environment,
    BALDUCORE_EMAIL_RELAY_SECRET: "",
    LIORA_EMAIL_RELAY_SECRET: secret,
  });
  assert.equal((await handle(request())).status, 503);
  assert.equal(calls.length, 0);
});
test("enforces actual body bytes even without trustworthy Content-Length", async () => {
  for (const headers of [{}, { "content-length": "1" }]) {
    const { handle, calls } = setup();
    assert.equal(
      (await handle(request("x".repeat(90_001), headers))).status,
      413,
    );
    assert.equal(calls.length, 0);
  }
});
test("rejects malformed payload, extra headers/fields, multiple recipients and oversized text", async () => {
  const cases = [
    "{",
    [],
    null,
    { ...payload, from: "attacker@example.test" },
    { ...payload, replyTo: "attacker@example.test" },
    { ...payload, to: ["a@example.test", "b@example.test"] },
    { ...payload, subject: "hello\r\nBcc: other@example.test" },
    { ...payload, text: "x".repeat(20_001) },
    { ...payload, html: "x".repeat(60_001) },
    { ...payload, text: "" },
  ];
  for (const body of cases) {
    const { handle, calls } = setup();
    assert.equal((await handle(request(body))).status, 400);
    assert.equal(calls.length, 0);
  }
});
test("sends one recipient with server-controlled identity using existing SMTP settings", async () => {
  const { handle, calls } = setup({
    ...environment,
    BALDUCORE_EMAIL_REPLY_TO: "support@example.test",
  });
  const response = await handle(request());
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(response.headers.get("cache-control"), "no-store");
  const [message, config] = calls[0];
  assert.deepEqual(message.from, {
    name: "BalduCore via Lucx Tech",
    address: "sender@example.test",
  });
  assert.equal(message.replyTo, "support@example.test");
  assert.equal(config.host, "smtp.hostinger.com");
  assert.equal(config.port, 465);
});
test("invalid SMTP config and sender do not attempt delivery", async () => {
  for (const extra of [
    { SMTP_PASSWORD: "" },
    { SMTP_PORT: "25" },
    { SMTP_USER: "invalid" },
    { BALDUCORE_EMAIL_REPLY_TO: "bad\r\naddress" },
  ]) {
    const { handle, calls } = setup({ ...environment, ...extra });
    assert.equal((await handle(request())).status, 503);
    assert.equal(calls.length, 0);
  }
});
test("unconfirmed SMTP result is not reported as success", async () => {
  const { handle, calls } = setup(environment, async () => false);
  assert.equal((await handle(request())).status, 502);
  assert.equal(calls.length, 1);
});
test("SMTP failure exposes no provider body, credential or recipient in logs", async () => {
  const logs = [];
  const original = console.error;
  console.error = (...args) => logs.push(args.join(" "));
  try {
    const { handle, calls } = setup(environment, async () => {
      throw new Error("test-password student@example.test private-body");
    });
    const response = await handle(request());
    assert.equal(response.status, 502);
    assert.equal(calls.length, 1);
    assert.deepEqual(logs, ["BALDUCORE_EMAIL_SEND_FAILED"]);
    assert.doesNotMatch(
      await response.text(),
      /test-password|student@example|private-body/,
    );
  } finally {
    console.error = original;
  }
});

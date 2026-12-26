import { timingSafeEqual } from "node:crypto";

const MAX_BYTES = 90_000;
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const CONTROLS = /[\u0000-\u001f\u007f]/;

type Environment = Record<string, string | undefined>;
export interface RelayMessage {
  from: { name: string; address: string };
  to: string[];
  subject: string;
  text?: string;
  html?: string;
  replyTo?: string;
}
export interface SmtpSettings {
  host: string;
  port: number;
  user: string;
  password: string;
}
interface Dependencies {
  environment: () => Environment;
  send: (message: RelayMessage, settings: SmtpSettings) => Promise<boolean>;
}
function reply(status: number, message?: string) {
  return Response.json(message ? { ok: false, message } : { ok: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}
function validEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 160 &&
    !CONTROLS.test(value) &&
    EMAIL.test(value)
  );
}
async function body(request: Request): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > MAX_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  const buffer = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(buffer);
}
export function createBalduCoreRelay(dependencies: Dependencies) {
  return async function POST(request: Request): Promise<Response> {
    const env = dependencies.environment();
    const secret = env.BALDUCORE_EMAIL_RELAY_SECRET;
    if (
      !secret ||
      secret.length < 32 ||
      secret.length > 512 ||
      !/^[\x21-\x7e]+$/.test(secret)
    )
      return reply(503, "Serviço de e-mail indisponível.");
    const header = request.headers.get("authorization");
    if (!header?.startsWith("Bearer ") || header.length > 1024)
      return reply(401, "Não autorizado.");
    const provided = Buffer.from(header.slice(7)),
      expected = Buffer.from(secret);
    if (
      provided.length !== expected.length ||
      !timingSafeEqual(provided, expected)
    )
      return reply(401, "Não autorizado.");
    if (
      request.headers
        .get("content-type")
        ?.split(";")[0]
        .trim()
        .toLowerCase() !== "application/json"
    )
      return reply(415, "Envie conteúdo JSON.");
    const length = request.headers.get("content-length");
    if (
      length !== null &&
      (!/^\d+$/.test(length) || Number(length) > MAX_BYTES)
    )
      return reply(413, "Conteúdo muito grande.");
    let value: unknown;
    try {
      const raw = await body(request);
      if (raw === null) return reply(413, "Conteúdo muito grande.");
      value = JSON.parse(raw);
    } catch {
      return reply(400, "JSON inválido.");
    }
    if (!value || typeof value !== "object" || Array.isArray(value))
      return reply(400, "Conteúdo inválido.");
    const payload = value as Record<string, unknown>;
    if (
      Object.keys(payload).some(
        (key) => !["to", "subject", "text", "html"].includes(key),
      )
    )
      return reply(400, "Campos não permitidos.");
    const { to, subject, text, html } = payload;
    if (
      !Array.isArray(to) ||
      to.length !== 1 ||
      !validEmail(to[0]) ||
      typeof subject !== "string" ||
      !subject.trim() ||
      subject.length > 180 ||
      CONTROLS.test(subject) ||
      (text !== undefined &&
        (typeof text !== "string" || text.length > 20_000)) ||
      (html !== undefined &&
        (typeof html !== "string" || html.length > 60_000)) ||
      (!(typeof text === "string" && text.trim()) &&
        !(typeof html === "string" && html.trim()))
    )
      return reply(400, "Informe um destinatário, assunto e conteúdo válidos.");
    const user = env.SMTP_USER,
      password = env.SMTP_PASSWORD;
    const port = Number(env.SMTP_PORT || 465);
    const host = env.SMTP_HOST || "smtp.hostinger.com";
    const replyTo = env.BALDUCORE_EMAIL_REPLY_TO?.trim();
    if (
      !validEmail(user) ||
      !password ||
      ![465, 587].includes(port) ||
      !host ||
      CONTROLS.test(host) ||
      (replyTo && !validEmail(replyTo))
    )
      return reply(503, "Serviço de e-mail indisponível.");
    try {
      const confirmed = await dependencies.send(
        {
          from: { name: "BalduCore via Lucx Tech", address: user },
          to: [to[0].toLowerCase()],
          subject: subject.trim(),
          text: typeof text === "string" ? text : undefined,
          html: typeof html === "string" ? html : undefined,
          replyTo: replyTo || undefined,
        },
        { host, port, user, password },
      );
      return confirmed
        ? reply(200)
        : reply(502, "Não foi possível confirmar o envio.");
    } catch {
      // Não registrar erro SMTP bruto, pois pode conter destinatário ou conteúdo.
      console.error("BALDUCORE_EMAIL_SEND_FAILED");
      return reply(502, "Não foi possível confirmar o envio.");
    }
  };
}

import nodemailer from "nodemailer";
import { createBalduCoreRelay } from "@/lib/balducore-email-relay";

export const runtime = "nodejs";
export const POST = createBalduCoreRelay({
  environment: () => process.env,
  async send(message, settings) {
    const transporter = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.port === 465,
      requireTLS: true,
      auth: { user: settings.user, pass: settings.password },
      connectionTimeout: 5_000,
      greetingTimeout: 5_000,
      socketTimeout: 8_000,
      disableFileAccess: true,
      disableUrlAccess: true,
      logger: false,
      debug: false,
    });
    const result = await transporter.sendMail(message);
    return (
      result.rejected.length === 0 &&
      result.accepted.some(
        (recipient) =>
          typeof recipient === "string" &&
          recipient.toLowerCase() === message.to[0],
      )
    );
  },
});

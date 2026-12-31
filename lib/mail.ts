import nodemailer from "nodemailer";
import type { Inquiry } from "./schema";
const e = process.env;
export function mailReady() {
  return !!(
    e.SMTP_HOST &&
    e.SMTP_USER &&
    e.SMTP_PASS &&
    e.CONTACT_TO &&
    e.SMTP_FROM
  );
}
export async function deliver(d: Inquiry) {
  const port = Number(e.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: e.SMTP_HOST,
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user: e.SMTP_USER, pass: e.SMTP_PASS },
    connectionTimeout: 8000,
    socketTimeout: 12000,
  });
  await transport.sendMail({
    from: e.SMTP_FROM,
    to: e.CONTACT_TO,
    replyTo: d.email,
    subject: "Portfolio | " + d.subject,
    text: [d.name, d.email, d.project, d.message].join("\n\n"),
  });
}

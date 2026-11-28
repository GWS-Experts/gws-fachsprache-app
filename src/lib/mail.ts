import "server-only";
import nodemailer from "nodemailer";

export function mailConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD);
}

export interface MailOptions {
  to: string;
  subject: string;
  text: string;
  /** Optional: HTML-Fassung (der Text bleibt als Alternative für einfache Mailprogramme). */
  html?: string;
  /** Optional: Abbestellen-Link (Kopfzeile List-Unsubscribe mit Ein-Klick-Abmeldung, RFC 8058). */
  unsubscribeUrl?: string;
  /** Optional: Anhänge, z. B. eine Kalenderdatei (.ics). */
  attachments?: { filename: string; content: string; contentType: string }[];
}

// Verschickt eine E-Mail über SMTP. Ohne SMTP-Konfiguration wird nichts
// verschickt und false zurückgegeben.
export async function sendMail({ to, subject, text, html, unsubscribeUrl, attachments }: MailOptions) {
  if (!mailConfigured()) return false;
  const port = Number(process.env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
  });
  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || `"GWS Fachsprache" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      ...(html ? { html } : {}),
      ...(attachments?.length ? { attachments } : {}),
      ...(unsubscribeUrl
        ? { list: { unsubscribe: unsubscribeUrl }, headers: { "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } }
        : {}),
    });
    return true;
  } catch (error) {
    console.error("E-Mail-Versand fehlgeschlagen", error);
    return false;
  }
}

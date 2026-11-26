import nodemailer from "nodemailer";

type EmailMessage = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD?.trim();
  if (!host || !user || !password) return undefined;

  const port = Number(process.env.SMTP_PORT?.trim() || "587");
  if (!Number.isInteger(port) || port < 1 || port > 65535) return undefined;

  const secureValue = process.env.SMTP_SECURE?.trim().toLowerCase();
  if (secureValue && secureValue !== "true" && secureValue !== "false") return undefined;

  return {
    host,
    port,
    secure: secureValue ? secureValue === "true" : port === 465,
    auth: { user, pass: password },
  };
}

export function isEmailConfigured(): boolean {
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.BONDTECH_FROM_EMAIL?.trim();

  return Boolean(
    getSmtpConfig() ||
    (gmailUser && gmailAppPassword) ||
    (apiKey && from),
  );
}

export async function sendEmail(message: EmailMessage): Promise<{ sent: boolean; reason?: string }> {
  const smtpConfig = getSmtpConfig();
  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.trim();
  const mailFrom =
    process.env.BONDTECH_FROM_EMAIL?.trim() ??
    process.env.BONTECH_FROM_EMAIL?.trim() ??
    (smtpConfig ? `BONDTECH <${smtpConfig.auth.user}>` : undefined) ??
    (gmailUser ? `BONDTECH <${gmailUser}>` : undefined);

  if (smtpConfig) {
    try {
      const transport = nodemailer.createTransport(smtpConfig);
      await transport.sendMail({
        from: mailFrom ?? `BONDTECH <${smtpConfig.auth.user}>`,
        to: message.to,
        subject: message.subject,
        text: message.text,
        html: message.html,
      });
      return { sent: true };
    } catch {
      return { sent: false, reason: "SMTP delivery failed." };
    }
  }

  if (gmailUser && gmailAppPassword) {
    try {
      const transport = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailAppPassword },
      });
      await transport.sendMail({
        from: mailFrom ?? `BONDTECH <${gmailUser}>`,
        to: message.to,
        subject: message.subject,
        text: message.text,
        html: message.html,
      });
      return { sent: true };
    } catch {
      return { sent: false, reason: "Gmail delivery failed." };
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = mailFrom;
  if (!apiKey || !from) {
    return { sent: false, reason: "Email delivery is not configured." };
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [message.to],
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  });

  if (!response.ok) {
    return { sent: false, reason: "Email delivery failed." };
  }
  return { sent: true };
}

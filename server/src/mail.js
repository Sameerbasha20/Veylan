// Email notifications. If SMTP isn't configured, emails are logged to the console instead.
import nodemailer from 'nodemailer';

const configured = Boolean(process.env.SMTP_HOST);
const transporter = configured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    })
  : null;

const FROM = process.env.MAIL_FROM || 'Veylan Systems <hello@veylan.com>';
const NOTIFY = process.env.NOTIFY_EMAIL || 'enquiries@veylan.com';
const PHONE = process.env.COMPANY_PHONE || '+1 (555) 014-2290';

async function send(msg) {
  if (!transporter) {
    console.log(`[mail:dev] To: ${msg.to} | Subject: ${msg.subject}\n${msg.text}\n`);
    return;
  }
  await transporter.sendMail({ from: FROM, ...msg });
}

const firstName = (name) => String(name).trim().split(/\s+/)[0];

export async function sendEnquiryEmails(e) {
  const lines = [
    `Name: ${e.name}`,
    `Email: ${e.email}`,
    `Phone: ${e.phone || '-'}`,
    `Company: ${e.company}`,
    `Team size: ${e.team_size}`,
    `Interested in: ${e.interests.length ? e.interests.join(', ') : '-'}`,
    `Page: ${e.source || '-'}`,
    '',
    e.message || '(no message)',
  ];
  const results = await Promise.allSettled([
    send({
      to: NOTIFY,
      replyTo: e.email,
      subject: `New IT review request: ${e.company} (${e.team_size})`,
      text: lines.join('\n'),
    }),
    send({
      to: e.email,
      subject: 'We got your request, Veylan Systems',
      text: `Hi ${firstName(e.name)},\n\nThanks for getting in touch. One of our team will reply within one business day to set up your free IT review. If something is urgent, call us on ${PHONE}.\n\nSpeak soon,\nThe Veylan Systems team`,
    }),
  ]);
  for (const r of results) if (r.status === 'rejected') console.error('[mail] send failed:', r.reason?.message);
}

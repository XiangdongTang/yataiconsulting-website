/**
 * New-inquiry email notification. Saving the inquiry never depends on this: the result is only
 * recorded in inquiries.notify_status (sent | failed | disabled) and shown in the admin.
 *
 * NOTIFY_PROVIDER:
 *   "cloudflare" – Cloudflare Email Service `send_email` binding named EMAIL
 *                  (needs the sending domain onboarded in Email Service; root MX records are not touched)
 *   "resend"     – Resend API, key in the RESEND_API_KEY secret
 *   anything else – notifications off ("disabled")
 */

const buildMessage = (env, inquiry) => {
  const adminUrl = `${env.PUBLIC_ORIGIN || ''}/admin/#/inquiry/${inquiry.ref}`;
  const subject = `[YATAI] New inquiry ${inquiry.ref} – ${inquiry.category}`;
  const lines = [
    `A new business inquiry was received on ${env.SITE_URL || 'https://yataiconsulting.com'}.`,
    '',
    `Inquiry number: ${inquiry.ref}`,
    `Received (UTC): ${inquiry.createdAt}`,
    `Category:       ${inquiry.category}`,
    `Name:           ${inquiry.name}`,
    `Company:        ${inquiry.company || '-'}`,
    `Country/Region: ${inquiry.country}`,
    `Email:          ${inquiry.email}`,
    `WhatsApp:       ${inquiry.whatsapp || '-'}`,
    `Sent from page: ${inquiry.source_page || '-'}`,
    '',
    'Message:',
    inquiry.message,
    '',
    `Open in the admin: ${adminUrl}`,
  ];
  return { subject, text: lines.join('\n') };
};

export const notifyNewInquiry = async (env, inquiry) => {
  const provider = String(env.NOTIFY_PROVIDER || '').toLowerCase();
  const to = env.NOTIFY_TO;
  const from = env.NOTIFY_FROM;
  if (!to || !from || !['cloudflare', 'resend'].includes(provider)) return 'disabled';

  const { subject, text } = buildMessage(env, inquiry);
  try {
    if (provider === 'cloudflare') {
      if (!env.EMAIL?.send) return 'failed';
      await env.EMAIL.send({ from, to, subject, text, replyTo: inquiry.email });
      return 'sent';
    }
    if (!env.RESEND_API_KEY) return 'failed';
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], subject, text, reply_to: inquiry.email }),
    });
    return res.ok ? 'sent' : 'failed';
  } catch (err) {
    console.error('notification failed', err?.code || err?.message || err);
    return 'failed';
  }
};

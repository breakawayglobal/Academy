// Welcome email sent through Resend the moment someone signs up for the
// $500 → $5,000 Challenge (see ../challenge-register.js).

const TELEGRAM_URL = 'https://t.me/+gCOwBaAsqzAzMzMy';
const BROKER_URL = 'https://my.tradequo.com/register?referral=01a1d31e-bb66-73c6-b50d-102bdd360d83';
const SUBJECT = 'Welcome to the Breakaway Trading Challenge';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const firstName = (name) => String(name || '').trim().split(/\s+/)[0] || 'trader';

const STEPS = [
  ['Join our Telegram group', 'and turn on notifications so you never miss an update.'],
  ['Open your broker account', `using our link: <a href="${BROKER_URL}" style="color:#22f08a;">open your Tradequo account here</a>.`],
  ['Fund your broker account.', 'You can start with as little as $100 USD. Only trade with money you can afford to lose.'],
  ['Download the Signal Vault app.', 'Search "Signal Vault" in the App Store (iPhone) or Google Play (Android) and install it.'],
  ['Show up every day.', 'Read the updates, ask questions and learn with the group. Consistency beats everything.'],
];

function html(name) {
  const rows = STEPS.map(([b, t], i) => {
    const pad = i === STEPS.length - 1 ? '0' : '0 0 14px';
    return `<tr><td width="30" valign="top" style="padding:${pad};color:#22f08a;font-weight:700;">${i + 1}</td><td style="padding:${pad};"><strong style="color:#f4f7fb;">${b}</strong> ${t}</td></tr>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${SUBJECT}</title></head>
<body style="margin:0;padding:0;background:#04070d;">
<div style="display:none;max-height:0;overflow:hidden;">You're in. Here's how to get set up in 5 steps.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#04070d;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Helvetica,Arial,sans-serif;color:#f4f7fb;">
<tr><td align="center" style="padding:0 0 28px;"><img src="https://breakaway.info/assets/images/challenge/breakaway-academy-logo.png" width="150" alt="Breakaway Academy" style="display:block;width:150px;height:auto;border:0;"></td></tr>
<tr><td style="background:#0b111c;border:1px solid #1d2a3c;border-radius:18px;padding:36px 32px;">
<p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:12px;letter-spacing:3px;color:#22f08a;">THE $500 → $5,000 CHALLENGE</p>
<h1 style="margin:0 0 22px;font-size:30px;line-height:1.15;font-weight:700;color:#f4f7fb;">Welcome to the Breakaway Trading Challenge, ${esc(firstName(name))}!</h1>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#c9d2df;">You're in, and we're glad you're here. You just joined a community of beginners and experienced traders from across the Caribbean, all working toward the same goal: following a real account from $500 to $5,000 and getting better at trading every day.</p>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#c9d2df;">Everything happens in our Telegram group: the live challenge account, trade ideas, market insights, lessons and the community cheering each other on. <strong style="color:#f4f7fb;">Join now</strong> so you don't miss a single move.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 30px;"><tr><td align="center" style="border-radius:12px;background:#22f08a;">
<a href="${TELEGRAM_URL}" style="display:block;padding:16px 24px;font-size:17px;font-weight:700;color:#03130a;text-decoration:none;border-radius:12px;">Join the Telegram group →</a></td></tr></table>
<p style="margin:0 0 14px;font-size:16px;font-weight:700;color:#f4f7fb;">Get set up in 5 steps</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5;color:#c9d2df;">
${rows}
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0 0;"><tr><td align="center" style="border-radius:12px;border:1px solid #2a3a50;">
<a href="${BROKER_URL}" style="display:block;padding:14px 24px;font-size:16px;font-weight:700;color:#f4f7fb;text-decoration:none;border-radius:12px;">Open your broker account →</a></td></tr></table>
<p style="margin:28px 0 0;font-size:16px;line-height:1.6;color:#c9d2df;">Whether you're brand new or already trading, there's a place for you here. Let's make it count.</p>
<p style="margin:18px 0 0;font-size:16px;line-height:1.6;color:#f4f7fb;">See you in the group,<br><strong>The Breakaway Academy team</strong></p>
</td></tr>
<tr><td style="padding:22px 8px 0;">
<p style="margin:0 0 10px;font-size:14px;line-height:1.55;color:#8d9bb0;"><strong style="color:#c9d2df;">P.S.</strong> Want one-on-one help getting started? Our $297 Private mentorship includes a private strategy call, help with your broker setup and a free pass to our next Stock Masterclass. <a href="https://breakaway.info/challenge#membership" style="color:#22f08a;">See the details</a>.</p>
<p style="margin:16px 0 0;font-size:12px;line-height:1.5;color:#5d6b80;">Trading involves risk and you can lose some or all of your money. Nothing in this email is financial advice, and results are not guaranteed.</p>
<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:#5d6b80;">You're getting this email because you signed up for the $500 to $5,000 Challenge at <a href="https://breakaway.info/challenge" style="color:#8d9bb0;">breakaway.info/challenge</a>. Don't want these emails? Just reply "unsubscribe".</p>
</td></tr></table></td></tr></table></body></html>`;
}

function text(name) {
  return `Welcome to the Breakaway Trading Challenge, ${firstName(name)}!

You're in, and we're glad you're here. Everything happens in our Telegram group: the live challenge account, trade ideas, market insights, lessons and the community. Join now:
${TELEGRAM_URL}

Get set up in 5 steps:
1. Join our Telegram group and turn on notifications.
2. Open your broker account using our link: ${BROKER_URL}
3. Fund your broker account. You can start with as little as $100 USD. Only trade with money you can afford to lose.
4. Download the Signal Vault app: search "Signal Vault" in the App Store (iPhone) or Google Play (Android).
5. Show up every day. Read the updates, ask questions and learn with the group.

See you in the group,
The Breakaway Academy team

P.S. Want one-on-one help? Our $297 Private mentorship: https://breakaway.info/challenge#membership

Trading involves risk and you can lose some or all of your money. Nothing in this email is financial advice.
You signed up at breakaway.info/challenge. Reply "unsubscribe" to stop these emails.`;
}

// Sends the welcome email. Never throws: a failed email must not fail the sign-up.
export async function sendWelcomeEmail({ name, email }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('welcome email skipped: RESEND_API_KEY is not set');
    return false;
  }
  const from = process.env.RESEND_FROM || 'Breakaway Academy <challenge@breakaway.info>';
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [email], subject: SUBJECT, html: html(name), text: text(name) }),
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      console.error('welcome email failed', res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error('welcome email failed', err.message);
    return false;
  }
}

export const _preview = { html, text, SUBJECT };

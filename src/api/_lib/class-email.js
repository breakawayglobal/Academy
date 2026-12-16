// Confirmation email sent through Resend when someone reserves a seat for the
// 2-Day Online Trading Introduction Class (see ../class-register.js).

const TELEGRAM_URL = 'https://t.me/+gCOwBaAsqzAzMzMy';
const CLASS_URL = 'https://breakaway.info/events';
const WELCOME_URL = 'https://breakaway.info/events/welcome';
const VIP_URL = 'https://www.paypal.com/ncp/payment/WFE6Z6X6TJ6UY';
const SUBJECT = "You're in: 2-Day Online Trading Introduction Class (Dec 17 & 18)";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const firstName = (name) => String(name || '').trim().split(/\s+/)[0] || 'trader';

const SESSIONS = [
  ['DAY 1', 'Thursday, December 17', '7:00 – 9:00 PM AST', 'The #1 mistake that keeps most traders broke & how Gold and the Nasdaq move'],
  ['DAY 2', 'Friday, December 18', '5:30 – 7:30 PM AST', 'Risk management, your trading plan & planning a Gold and a Nasdaq trade'],
];

function html(name) {
  const rows = SESSIONS.map(([d, date, time, topic], i) => `<tr><td style="padding:${i ? '12px' : '0'} 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #1d2a3c;border-radius:12px;background:#0e1624;"><tr><td style="padding:14px 16px;">
<p style="margin:0;font-family:'Courier New',monospace;font-size:12px;letter-spacing:2px;color:#22f08a;">${d} · ${time}</p>
<p style="margin:4px 0 2px;font-size:17px;font-weight:700;color:#f4f7fb;">${date}</p>
<p style="margin:0;font-size:14px;line-height:1.5;color:#c9d2df;">${topic}</p></td></tr></table></td></tr>`).join('\n');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(SUBJECT)}</title></head>
<body style="margin:0;padding:0;background:#04070d;">
<div style="display:none;max-height:0;overflow:hidden;">Your free seat is reserved. Learn to trade Gold &amp; the Nasdaq — Thu Dec 17 (7–9 PM) &amp; Fri Dec 18 (5:30–7:30 PM AST).</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#04070d;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Helvetica,Arial,sans-serif;color:#f4f7fb;">
<tr><td align="center" style="padding:0 0 28px;"><img src="https://breakaway.info/assets/images/challenge/breakaway-academy-logo.png" width="150" alt="Breakaway Academy" style="display:block;width:150px;height:auto;border:0;"></td></tr>
<tr><td style="background:#0b111c;border:1px solid #1d2a3c;border-radius:18px;padding:36px 32px;">
<p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:12px;letter-spacing:3px;color:#22f08a;">FREE 2-DAY LIVE ONLINE CLASS</p>
<h1 style="margin:0 0 22px;font-size:30px;line-height:1.15;font-weight:700;color:#f4f7fb;">You're in, ${esc(firstName(name))}! Your seat is reserved.</h1>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#c9d2df;">Thanks for registering for the <strong style="color:#f4f7fb;">2-Day Online Trading Introduction Class</strong>. Over two live evenings you'll discover the <strong style="color:#f4f7fb;">#1 mistake that keeps most traders broke</strong>, learn how to trade <strong style="color:#f5c451;">Gold</strong> and the <strong style="color:#4fb6ff;">Nasdaq</strong>, and leave with a plan.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 4px;"><tr>
<td width="50%" valign="top" style="padding:0 6px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #5c4a1c;border-radius:12px;background:#17130a;"><tr><td style="padding:16px;">
<p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#f5c451;">XAU/USD</p>
<p style="margin:4px 0 6px;font-size:19px;font-weight:700;color:#f5c451;">🥇 Gold</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#c9d2df;">What moves the gold price, the best times to trade it and how to size your position.</p>
</td></tr></table></td>
<td width="50%" valign="top" style="padding:0 0 0 6px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #1d4466;border-radius:12px;background:#0a1420;"><tr><td style="padding:16px;">
<p style="margin:0;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#4fb6ff;">NAS100</p>
<p style="margin:4px 0 6px;font-size:19px;font-weight:700;color:#4fb6ff;">📈 Nasdaq</p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#c9d2df;">The top US tech stocks in one market: timing the open, news and planning a trade.</p>
</td></tr></table></td>
</tr></table>
<p style="margin:22px 0 12px;font-size:16px;font-weight:700;color:#f4f7fb;">Save the dates</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows}
</table>
<p style="margin:14px 0 0;font-size:13px;line-height:1.5;color:#8d9bb0;">Times are Curaçao / Atlantic time (AST). Same time in Aruba, Bonaire, Sint Maarten and Barbados; in Jamaica it's 6:00 – 8:00 PM and 4:30 – 6:30 PM.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:26px 0 0;"><tr><td align="center" style="border-radius:12px;background:#22f08a;">
<a href="${WELCOME_URL}" style="display:block;padding:16px 24px;font-size:17px;font-weight:700;color:#03130a;text-decoration:none;border-radius:12px;">Add both dates to my calendar →</a></td></tr></table>
<p style="margin:28px 0 10px;font-size:16px;font-weight:700;color:#f4f7fb;">How to join</p>
<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#c9d2df;">The class is live online — join from your phone, tablet or computer. We'll send you the class link by email before we start, and share it in our Telegram channel. Join the channel now so you don't miss it:</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="border-radius:12px;border:1px solid #2a3a50;">
<a href="${TELEGRAM_URL}" style="display:block;padding:14px 24px;font-size:16px;font-weight:700;color:#f4f7fb;text-decoration:none;border-radius:12px;">Join the Telegram channel →</a></td></tr></table>
<p style="margin:28px 0 0;font-size:16px;line-height:1.6;color:#c9d2df;">Bring your questions — there's a live Q&amp;A on Day 2. Know someone who wants to learn to trade? Forward them this link: <a href="${CLASS_URL}" style="color:#22f08a;">breakaway.info/events</a></p>
<p style="margin:18px 0 0;font-size:16px;line-height:1.6;color:#f4f7fb;">See you on the 17th,<br><strong>The Breakaway Academy team</strong></p>
</td></tr>
<tr><td style="padding:18px 0 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #6b5420;border-radius:14px;background:#17130a;"><tr><td style="padding:20px 22px;">
<p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#f5c451;">P.S. · UPGRADE TO VIP</p>
<p style="margin:0 0 8px;font-size:18px;font-weight:700;color:#f4f7fb;">Want personal help? Go VIP for <span style="color:#f5c451;">$97</span>.</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.55;color:#c9d2df;">Get an extra 1-hour VIP session with your host, your own personal trading plan and help setting up your broker account.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:10px;background:#f5c451;">
<a href="${VIP_URL}" style="display:block;padding:12px 20px;font-size:15px;font-weight:700;color:#2a1c02;text-decoration:none;border-radius:10px;">Get VIP — $97 →</a></td></tr></table>
</td></tr></table>
</td></tr>
<tr><td style="padding:22px 8px 0;">
<p style="margin:0;font-size:12px;line-height:1.5;color:#5d6b80;">This class is educational. Nothing in it or in this email is financial advice. Trading involves risk and you can lose some or all of your money; results are not guaranteed.</p>
<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:#5d6b80;">You're getting this email because you registered at <a href="${CLASS_URL}" style="color:#8d9bb0;">breakaway.info/events</a>. Don't want these emails? Just reply "unsubscribe".</p>
</td></tr></table></td></tr></table></body></html>`;
}

function text(name) {
  return `You're in, ${firstName(name)}! Your seat is reserved.

Thanks for registering for the 2-Day Online Trading Introduction Class. Over two live evenings you'll discover the #1 mistake that keeps most traders broke, learn how to trade Gold (XAU/USD) and the Nasdaq (NAS100), and leave with a plan.

SAVE THE DATES (Curaçao / Atlantic time, AST)
- Day 1: Thursday, December 17, 7:00 – 9:00 PM — The #1 mistake & how Gold and the Nasdaq move
- Day 2: Friday, December 18, 5:30 – 7:30 PM — Risk management, your trading plan & planning a Gold and a Nasdaq trade
(Jamaica: 6:00 – 8:00 PM and 4:30 – 6:30 PM)

Add both dates to your calendar: ${WELCOME_URL}

HOW TO JOIN
The class is live online. We'll email you the class link before we start and share it in our Telegram channel. Join now: ${TELEGRAM_URL}

See you on the 17th,
The Breakaway Academy team

P.S. Want personal help? Go VIP for $97: an extra 1-hour VIP session with your host, your own personal trading plan and help setting up your broker account.
Get VIP: ${VIP_URL}

This class is educational and not financial advice. Trading involves risk and you can lose some or all of your money.
You registered at ${CLASS_URL}. Reply "unsubscribe" to stop these emails.`;
}

// Sends the confirmation. Never throws: a failed email must not fail the sign-up.
export async function sendClassConfirmation({ name, email }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('class email skipped: RESEND_API_KEY is not set');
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
      console.error('class email failed', res.status, await res.text());
      return false;
    }
    return true;
  } catch (err) {
    console.error('class email failed', err.message);
    return false;
  }
}

export const _preview = { html, text, SUBJECT };

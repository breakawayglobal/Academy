// Follow-up sequence for the 2-Day Online Trading Introduction Class
// (breakaway.info/events). When someone reserves a seat, every email below
// whose send time is still in the future is scheduled for them in Resend
// (scheduled_at). Follow-ups go every other day; each class day has 3 reminders.
//
// All times are Curaçao / Atlantic time (AST, UTC-4).

const TELEGRAM_URL = 'https://t.me/+gCOwBaAsqzAzMzMy';
const CLASS_URL = 'https://breakaway.info/events';
const CALENDAR_URL = 'https://breakaway.info/events/welcome';
// Always points to the current class link (set joinUrl in class-config.js),
// so scheduled emails stay valid even if the Zoom/Meet link changes.
const LIVE_URL = 'https://breakaway.info/events/live';
const VIP_URL = 'https://www.paypal.com/ncp/payment/WFE6Z6X6TJ6UY';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const firstName = (name) => String(name || '').trim().split(/\s+/)[0] || 'trader';

const P = 'margin:0 0 16px;font-size:16px;line-height:1.6;color:#c9d2df;';
const W = 'color:#f4f7fb;';
const p = (html) => `<p style="${P}">${html}</p>`;
const b = (t) => `<strong style="${W}">${t}</strong>`;
const gold = (t) => `<strong style="color:#f5c451;">${t}</strong>`;
const blue = (t) => `<strong style="color:#4fb6ff;">${t}</strong>`;
const button = (href, label, primary = true) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 8px;"><tr><td align="center" style="border-radius:12px;${primary ? 'background:#22f08a;' : 'border:1px solid #2a3a50;'}">
<a href="${href}" style="display:block;padding:15px 24px;font-size:16px;font-weight:700;color:${primary ? '#03130a' : '#f4f7fb'};text-decoration:none;border-radius:12px;">${label}</a></td></tr></table>`;
const list = (items) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px;font-size:15px;line-height:1.5;color:#c9d2df;">${items
  .map((t, i) => `<tr><td width="28" valign="top" style="padding:0 0 10px;color:#22f08a;font-weight:700;">${i + 1}</td><td style="padding:0 0 10px;">${t}</td></tr>`)
  .join('')}</table>`;
const day2Note = `<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#8d9bb0;">Day 2: 5:30 – 7:30 PM Curaçao / Atlantic time (AST) — same time in Aruba, Bonaire, Sint Maarten and Barbados; 4:30 – 6:30 PM in Jamaica.</p>`;
const timesNote = `<p style="margin:0 0 16px;font-size:13px;line-height:1.5;color:#8d9bb0;">7:00 – 9:00 PM Curaçao / Atlantic time (AST) — same time in Aruba, Bonaire, Sint Maarten and Barbados; 6:00 – 8:00 PM in Jamaica.</p>`;

const vipBox = (headline) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #6b5420;border-radius:14px;background:#17130a;"><tr><td style="padding:20px 22px;">
<p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#f5c451;">P.S. · VIP SEAT</p>
<p style="margin:0 0 8px;font-size:18px;font-weight:700;color:#f4f7fb;">${headline}</p>
<p style="margin:0 0 14px;font-size:14px;line-height:1.55;color:#c9d2df;">An extra 1-hour VIP session with your host, your own personal trading plan and help setting up your broker account — $97, one time.</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:10px;background:#f5c451;">
<a href="${VIP_URL}" style="display:block;padding:12px 20px;font-size:15px;font-weight:700;color:#2a1c02;text-decoration:none;border-radius:10px;">Get VIP — $97 →</a></td></tr></table>
</td></tr></table>`;

function layout({ subject, preheader, eyebrow, heading, body, vip }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#04070d;">
<div style="display:none;max-height:0;overflow:hidden;">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#04070d;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;font-family:Helvetica,Arial,sans-serif;color:#f4f7fb;">
<tr><td align="center" style="padding:0 0 28px;"><img src="https://breakaway.info/assets/images/challenge/breakaway-academy-logo.png" width="150" alt="Breakaway Academy" style="display:block;width:150px;height:auto;border:0;"></td></tr>
<tr><td style="background:#0b111c;border:1px solid #1d2a3c;border-radius:18px;padding:36px 32px;">
<p style="margin:0 0 6px;font-family:'Courier New',monospace;font-size:12px;letter-spacing:3px;color:#22f08a;">${eyebrow}</p>
<h1 style="margin:0 0 22px;font-size:28px;line-height:1.18;font-weight:700;color:#f4f7fb;">${heading}</h1>
${body}
<p style="margin:22px 0 0;font-size:16px;line-height:1.6;color:#f4f7fb;">See you in class,<br><strong>The Breakaway Academy team</strong></p>
</td></tr>
${vip ? `<tr><td style="padding:18px 0 0;">${vipBox(vip)}</td></tr>` : ''}
<tr><td style="padding:22px 8px 0;">
<p style="margin:0;font-size:12px;line-height:1.5;color:#5d6b80;">This class is educational. Nothing in it or in this email is financial advice. Trading involves risk and you can lose some or all of your money; results are not guaranteed.</p>
<p style="margin:10px 0 0;font-size:12px;line-height:1.5;color:#5d6b80;">You're getting this email because you reserved a seat at <a href="${CLASS_URL}" style="color:#8d9bb0;">breakaway.info/events</a>. Don't want these emails? Just reply "unsubscribe".</p>
</td></tr></table></td></tr></table></body></html>`;
}

const FOOTER_TEXT = `This class is educational and not financial advice. Trading involves risk and you can lose some or all of your money.
You reserved a seat at ${CLASS_URL}. Reply "unsubscribe" to stop these emails.`;
const VIP_TEXT = `P.S. Want personal help? VIP seat ($97): an extra 1-hour VIP session with your host, your own personal trading plan and help setting up your broker account. ${VIP_URL}`;

// key, send time (UTC), and content builders.
export const SEQUENCE = [
  {
    key: 'followup-1',
    sendAt: '2026-12-11T14:00:00Z', // Fri Dec 11, 10:00 AM AST
    subject: 'The mistake that keeps most traders broke 👀',
    build: (n) => ({
      preheader: "It's not what most people think. We reveal it live on Thursday.",
      eyebrow: '6 DAYS TO GO',
      heading: `${esc(n)}, most traders lose for the same reason.`,
      body:
        p(`And it's ${b('not')} because they picked the wrong stock, missed a secret indicator or didn't have enough money to start.`) +
        p(`It's one mistake — and almost every new trader makes it. It quietly drains accounts, even when people are "right" about where the market is going.`) +
        p(`On ${b('Thursday, December 17 at 7 PM')} we reveal exactly what it is, why it happens and the simple habits that help you avoid it from your very first trade. Then we put it to work on two of the world's most popular markets: ${gold('Gold')} and the ${blue('Nasdaq')}.`) +
        p(`Make sure both evenings are in your calendar:`) +
        button(CALENDAR_URL, 'Add Dec 17 & 18 to my calendar →') +
        timesNote,
      vip: 'Want personal help getting started?',
    }),
    text: (n) => `${n}, most traders lose for the same reason.

And it's not because they picked the wrong stock, missed a secret indicator or didn't have enough money to start. It's one mistake — and almost every new trader makes it.

On Thursday, December 17 at 7 PM AST we reveal exactly what it is, why it happens and how to avoid it. Then we put it to work on Gold and the Nasdaq.

Add both evenings to your calendar: ${CALENDAR_URL}

See you in class,
The Breakaway Academy team

${VIP_TEXT}

${FOOTER_TEXT}`,
  },
  {
    key: 'followup-2',
    sendAt: '2026-12-13T14:00:00Z', // Sun Dec 13, 10:00 AM AST
    subject: 'Gold or Nasdaq: which one is for you?',
    build: (n) => ({
      preheader: "A quick look at the two markets we'll trade in class.",
      eyebrow: '4 DAYS TO GO',
      heading: `Gold or Nasdaq, ${esc(n)}? Here's a sneak peek.`,
      body:
        p(`In class we focus on two markets. Here's a quick taste of each:`) +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;"><tr><td style="border:1px solid #5c4a1c;border-radius:12px;background:#17130a;padding:16px 18px;">
<p style="margin:0 0 4px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#f5c451;">XAU/USD</p>
<p style="margin:0 0 6px;font-size:18px;font-weight:700;color:#f5c451;">🥇 Gold</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#c9d2df;">The classic safe-haven. Gold reacts to the US dollar, interest rates and world news, and it can move fast — which is why position sizing matters so much.</p>
</td></tr><tr><td style="height:10px;"></td></tr><tr><td style="border:1px solid #1d4466;border-radius:12px;background:#0a1420;padding:16px 18px;">
<p style="margin:0 0 4px;font-family:'Courier New',monospace;font-size:11px;letter-spacing:2px;color:#4fb6ff;">NAS100</p>
<p style="margin:0 0 6px;font-size:18px;font-weight:700;color:#4fb6ff;">📈 Nasdaq 100</p>
<p style="margin:0;font-size:14px;line-height:1.55;color:#c9d2df;">The biggest US tech companies — Apple, Nvidia, Microsoft, Amazon — in one market. It's most active around the US open at 10:30 AM AST.</p>
</td></tr></table>` +
        p(`You don't have to pick one yet. In class you'll learn what moves each market, the best times to trade them and how to plan a trade step by step — then decide what fits you.`) +
        p(`Want a head start? Join the Telegram channel, where we share market insights before class:`) +
        button(TELEGRAM_URL, 'Join the Telegram channel →', false),
      vip: 'Get a trading plan built around your market.',
    }),
    text: (n) => `Gold or Nasdaq, ${n}? Here's a sneak peek.

GOLD (XAU/USD): The classic safe-haven. Gold reacts to the US dollar, interest rates and world news, and it can move fast — which is why position sizing matters so much.

NASDAQ 100 (NAS100): The biggest US tech companies — Apple, Nvidia, Microsoft, Amazon — in one market. It's most active around the US open at 10:30 AM AST.

You don't have to pick one yet. In class you'll learn what moves each market, the best times to trade them and how to plan a trade step by step.

Join the Telegram channel for a head start: ${TELEGRAM_URL}

See you in class,
The Breakaway Academy team

${VIP_TEXT}

${FOOTER_TEXT}`,
  },
  {
    key: 'followup-3',
    sendAt: '2026-12-15T14:00:00Z', // Tue Dec 15, 10:00 AM AST
    subject: '2 days to go: get ready for class ✅',
    build: (n) => ({
      preheader: 'A 2-minute checklist so you get the most out of Thursday.',
      eyebrow: '2 DAYS TO GO',
      heading: `Almost time, ${esc(n)}. Let's get you ready.`,
      body:
        p(`The 2-Day Online Trading Introduction Class starts ${b('this Thursday at 7 PM')}. Take two minutes to get set up:`) +
        list([
          `${b('Save both dates')} — Thursday Dec 17 and Friday Dec 18, 7:00 – 9:00 PM AST.`,
          `${b('Join our Telegram channel')} — reminders and the class link are posted there too.`,
          `${b('Check your setup')} — phone, tablet or computer with a stable internet connection.`,
          `${b('Bring a notebook')} and the questions you've always wanted to ask about trading.`,
          `${b('Bring a friend')} — forward them breakaway.info/events. It's free.`,
        ]) +
        button(CALENDAR_URL, 'Add both dates to my calendar →') +
        button(TELEGRAM_URL, 'Join the Telegram channel →', false),
      vip: 'Last chance to go VIP before class starts.',
    }),
    text: (n) => `Almost time, ${n}. Let's get you ready.

The class starts this Thursday at 7 PM AST. A quick checklist:
1. Save both dates — Thursday Dec 17 and Friday Dec 18, 7:00 – 9:00 PM AST.
2. Join our Telegram channel — reminders and the class link are posted there too: ${TELEGRAM_URL}
3. Check your setup — phone, tablet or computer with a stable internet connection.
4. Bring a notebook and your questions.
5. Bring a friend — forward them ${CLASS_URL}. It's free.

Add both dates to your calendar: ${CALENDAR_URL}

See you in class,
The Breakaway Academy team

${VIP_TEXT}

${FOOTER_TEXT}`,
  },
  {
    key: 'reminder-morning',
    sendAt: '2026-12-17T13:00:00Z', // Thu Dec 17, 9:00 AM AST
    subject: 'Today at 7 PM: Day 1 of the Trading Class',
    build: (n) => ({
      preheader: 'Tonight we reveal the #1 mistake. Here is your class link.',
      eyebrow: 'TODAY · DAY 1',
      heading: `It's class day, ${esc(n)}! 🎉`,
      body:
        p(`Tonight at ${b('7:00 PM AST')} we go live with Day 1 of the 2-Day Online Trading Introduction Class.`) +
        p(`${b("On tonight's agenda:")}`) +
        list([
          'The #1 mistake that keeps most traders broke — and how to avoid it',
          `How ${gold('Gold')} and the ${blue('Nasdaq')} really move`,
          'Reading a chart: candlesticks, trends, support and resistance',
        ]) +
        p(`Save this link — it takes you straight into the class:`) +
        button(LIVE_URL, 'My class link →') +
        timesNote,
      vip: null,
    }),
    text: (n) => `It's class day, ${n}!

Tonight at 7:00 PM AST we go live with Day 1 of the 2-Day Online Trading Introduction Class.

On tonight's agenda:
1. The #1 mistake that keeps most traders broke — and how to avoid it
2. How Gold and the Nasdaq really move
3. Reading a chart: candlesticks, trends, support and resistance

Your class link: ${LIVE_URL}
(7:00 – 9:00 PM AST; 6:00 – 8:00 PM in Jamaica)

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
  {
    key: 'reminder-1h',
    sendAt: '2026-12-17T22:00:00Z', // Thu Dec 17, 6:00 PM AST
    subject: 'We start in 1 hour ⏰',
    build: (n) => ({
      preheader: 'Day 1 starts at 7:00 PM AST. Grab a notebook and join us.',
      eyebrow: 'STARTS IN 1 HOUR',
      heading: `One hour to go, ${esc(n)}.`,
      body:
        p(`Day 1 of the Trading Introduction Class starts at ${b('7:00 PM AST')} — in one hour.`) +
        p(`Grab a notebook, find a quiet spot and join a few minutes early so you don't miss the start. Tonight we reveal the #1 mistake that keeps most traders broke.`) +
        button(LIVE_URL, 'Join the class →'),
      vip: null,
    }),
    text: (n) => `One hour to go, ${n}.

Day 1 of the Trading Introduction Class starts at 7:00 PM AST — in one hour. Grab a notebook, find a quiet spot and join a few minutes early.

Join the class: ${LIVE_URL}

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
  {
    key: 'reminder-live',
    sendAt: '2026-12-17T22:55:00Z', // Thu Dec 17, 6:55 PM AST
    subject: "🔴 We're starting now — join here",
    build: (n) => ({
      preheader: 'Day 1 is starting. Tap to join the class.',
      eyebrow: 'STARTING NOW',
      heading: `We're going live, ${esc(n)}!`,
      body:
        p(`Day 1 of the Trading Introduction Class is starting right now. Tap the button to join — see you inside.`) +
        button(LIVE_URL, 'Join the class now →'),
      vip: null,
    }),
    text: (n) => `We're going live, ${n}!

Day 1 of the Trading Introduction Class is starting right now. Join here: ${LIVE_URL}

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
  {
    key: 'day2-morning',
    sendAt: '2026-12-18T13:00:00Z', // Fri Dec 18, 9:00 AM AST
    subject: 'Today at 5:30 PM: Day 2 — your trading plan',
    build: (n) => ({
      preheader: 'Day 2 starts earlier today: 5:30 PM AST. Risk management, your trading plan and live Q&A.',
      eyebrow: 'TODAY · DAY 2',
      heading: `Day 2 is today, ${esc(n)} — at 5:30 PM!`,
      body:
        p(`Last night you learned the #1 mistake. Today we turn it into a plan you can actually follow. ${b('Note the earlier time: Day 2 starts at 5:30 PM AST')} (until 7:30 PM).`) +
        p(`${b("On today's agenda:")}`) +
        list([
          'Risk management: how much to risk per trade so one loss never wipes you out',
          `Step by step: planning a ${gold('Gold')} trade and a ${blue('Nasdaq')} trade`,
          'Building your own simple trading plan',
          'Live Q&amp;A — bring your questions',
        ]) +
        p(`Missed Day 1? Come anyway — today still stands on its own.`) +
        button(LIVE_URL, 'My class link →') +
        day2Note,
      vip: null,
    }),
    text: (n) => `Day 2 is today, ${n} — at 5:30 PM!

Last night you learned the #1 mistake. Today we turn it into a plan you can actually follow. Note the earlier time: Day 2 runs 5:30 – 7:30 PM AST.

On today's agenda:
1. Risk management: how much to risk per trade so one loss never wipes you out
2. Step by step: planning a Gold trade and a Nasdaq trade
3. Building your own simple trading plan
4. Live Q&A — bring your questions

Missed Day 1? Come anyway — today still stands on its own.

Your class link: ${LIVE_URL}
(5:30 – 7:30 PM AST; 4:30 – 6:30 PM in Jamaica)

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
  {
    key: 'day2-1h',
    sendAt: '2026-12-18T20:30:00Z', // Fri Dec 18, 4:30 PM AST
    subject: 'Day 2 starts in 1 hour ⏰',
    build: (n) => ({
      preheader: 'Day 2 starts at 5:30 PM AST. Bring your questions for the live Q&A.',
      eyebrow: 'STARTS IN 1 HOUR',
      heading: `One hour to Day 2, ${esc(n)}.`,
      body:
        p(`Day 2 of the Trading Introduction Class starts at ${b('5:30 PM AST')} — in one hour.`) +
        p(`Tonight we build your trading plan and plan a Gold and a Nasdaq trade together. Write down your questions — we finish with a live Q&amp;A.`) +
        button(LIVE_URL, 'Join the class →'),
      vip: null,
    }),
    text: (n) => `One hour to Day 2, ${n}.

Day 2 of the Trading Introduction Class starts at 5:30 PM AST — in one hour. Tonight we build your trading plan and plan a Gold and a Nasdaq trade together. Bring your questions for the live Q&A.

Join the class: ${LIVE_URL}

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
  {
    key: 'day2-live',
    sendAt: '2026-12-18T21:25:00Z', // Fri Dec 18, 5:25 PM AST
    subject: "🔴 Day 2 is starting now — join here",
    build: (n) => ({
      preheader: 'Day 2 is starting. Tap to join the class.',
      eyebrow: 'STARTING NOW',
      heading: `Day 2 is going live, ${esc(n)}!`,
      body:
        p(`Day 2 of the Trading Introduction Class is starting right now. Tap the button to join — see you inside.`) +
        button(LIVE_URL, 'Join the class now →'),
      vip: null,
    }),
    text: (n) => `Day 2 is going live, ${n}!

Day 2 of the Trading Introduction Class is starting right now. Join here: ${LIVE_URL}

See you in class,
The Breakaway Academy team

${FOOTER_TEXT}`,
  },
];

export function renderStep(step, name) {
  const n = firstName(name);
  return { subject: step.subject, html: layout({ subject: step.subject, ...step.build(n) }), text: step.text(n) };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function sendOne(key, from, payload) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, ...payload }),
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 429) { await sleep(1000 * (attempt + 1)); continue; }
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
    return (await res.json()).id;
  }
  throw new Error('rate limited');
}

// Schedules every step whose send time is at least 5 minutes away.
// Never throws. Returns how many were scheduled.
export async function scheduleClassSequence({ name, email }, { now = Date.now(), steps = SEQUENCE } = {}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.warn('class sequence skipped: RESEND_API_KEY is not set');
    return 0;
  }
  const from = process.env.RESEND_FROM || 'Breakaway Academy <challenge@breakaway.info>';
  let scheduled = 0;
  for (const step of steps) {
    if (Date.parse(step.sendAt) - now < 5 * 60 * 1000) continue;
    try {
      const { subject, html, text } = renderStep(step, name);
      await sendOne(key, from, { to: [email], subject, html, text, scheduled_at: step.sendAt });
      scheduled++;
    } catch (err) {
      console.error('class sequence step failed', step.key, err.message);
    }
    await sleep(250); // stay under Resend's rate limit
  }
  return scheduled;
}

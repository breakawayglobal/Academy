// Send a challenge email to enrollees through Resend.
//
//   node emails/send-challenge-email.mjs --test someone@example.com   # one test email
//   node emails/send-challenge-email.mjs --all                         # every enrollee (asks to confirm)
//   add --campaign fund-account to send another email (default week-1)
//   add --at 2026-12-07T11:00:00Z to schedule delivery in Resend instead of sending now
//
// Needs in src/.env.local: VITE_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
// RESEND_API_KEY and RESEND_FROM (e.g. "Breakaway Academy <challenge@breakaway.info>",
// on a domain verified in Resend).
import { readFileSync, existsSync, appendFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const envFile = join(root, "src/.env.local");
const env = { ...process.env };
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const args = process.argv.slice(2);

// Pick the email with --campaign <name> (default week-1). Each campaign keeps
// its own log, so re-running never sends the same email to someone twice.
const CAMPAIGNS = {
  "week-1": { subject: "Day one is here. Join us in Telegram 🚀", template: "challenge-week-1.html" },
  "fund-account": { subject: "Your dream is one decision away", template: "challenge-fund-account.html" },
  // Skips anyone already registered for the class.
  "class-invite": { subject: "Tomorrow: a free trading class for you 🎓", template: "challenge-class-invite.html", skipClassRegistered: true },
};
const campaignName = args.includes("--campaign") ? args[args.indexOf("--campaign") + 1] : "week-1";
if (!CAMPAIGNS[campaignName]) { console.error(`Unknown --campaign. Use: ${Object.keys(CAMPAIGNS).join(", ")}`); process.exit(1); }
const SUBJECT = CAMPAIGNS[campaignName].subject;
const TEMPLATE = join(root, "emails", CAMPAIGNS[campaignName].template);
const LOG = join(root, `emails/sent-challenge-${campaignName}.log`);

const testTo = args[args.indexOf("--test") + 1];
const sendAll = args.includes("--all");
const at = args.includes("--at") ? args[args.indexOf("--at") + 1] : null;
if (at && isNaN(Date.parse(at))) { console.error("Bad --at time"); process.exit(1); }
if (!(args.includes("--test") && testTo) && !sendAll) {
  console.error("Use --test <email> or --all");
  process.exit(1);
}
for (const k of ["RESEND_API_KEY", "RESEND_FROM", ...(sendAll ? ["VITE_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"] : [])]) {
  if (!env[k]) { console.error(`Missing ${k} in src/.env.local`); process.exit(1); }
}

const html = readFileSync(TEMPLATE, "utf8");
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const firstName = (name) => (String(name || "").trim().split(/\s+/)[0] || "trader");
const fundAccountText = (name) => `Hi ${firstName(name)}, your dream is one decision away.

The $500 → $5,000 Challenge is live, and the group is already trading together in Telegram.

Every great result starts with a single decision. Right now, your dream is only one decision away. That decision is to fund your account and get going.

You don't need thousands to start. You can begin with as little as $100 USD. What matters most is that you start, show up and learn with us every day.

Here's how to make your move today:
1. Open your broker account using our link: https://my.tradequo.com/register?referral=01a1d31e-bb66-73c6-b50d-102bdd360d83
2. Fund your account. Start with $100 or more. Only use money you can afford to lose.
3. Jump into Telegram and follow along with the challenge account: https://t.me/+gCOwBaAsqzAzMzMy

Don't wait for the "perfect moment." It doesn't come. The people who grow the most are the ones who decide, act and stay consistent. Let today be the day you decide.

See you in the group,
The Breakaway Academy team

P.S. Want help getting set up? Our $297 Private mentorship: https://breakaway.info/challenge#membership

Trading involves risk and you can lose some or all of your money. Nothing in this email is financial advice.
You signed up at breakaway.info/challenge. Reply "unsubscribe" to stop these emails.`;
const classInviteText = (name) => `${firstName(name)}, tomorrow we're hosting a free trading class — and you're invited.

As part of the $500 → $5,000 Challenge community, you get first access to our free 2-Day Online Trading Introduction Class.

Over two live evenings you'll discover the #1 mistake that keeps most traders broke, learn how to trade Gold and the Nasdaq, and leave with a plan.

Day 1: Thursday, December 17 · 7:00 – 9:00 PM AST
Day 2: Friday, December 18 · 5:30 – 7:30 PM AST
Live online on Zoom.

Register free here: https://www.breakaway.info/events
(Register so you get the class link and reminders by email.)

See you tomorrow,
The Breakaway Academy team

P.S. Want personal help? The VIP seat ($97) adds an extra 1-hour VIP session, your own trading plan and help setting up your broker account: https://www.breakaway.info/events#seats

This class is educational. Trading involves risk and you can lose some or all of your money. Nothing in this email is financial advice.
You signed up at breakaway.info/challenge. Reply "unsubscribe" to stop these emails.`;
const TEXTS = { "week-1": (n) => week1Text(n), "fund-account": (n) => fundAccountText(n), "class-invite": (n) => classInviteText(n) };
const week1Text = (name) => `Day one is here, ${firstName(name)}. Let's get going.

The $500 to $5,000 Challenge officially starts today, and this is going to be an amazing trading week.

Everything happens in our Telegram group: the live challenge account, trade ideas, market insights, lessons and the community. If you haven't joined yet, do it now:
https://t.me/+gCOwBaAsqzAzMzMy

Get set up in 5 steps:
1. Join our Telegram group and turn on notifications: https://t.me/+gCOwBaAsqzAzMzMy
2. Open your broker account using our link: https://my.tradequo.com/register?referral=01a1d31e-bb66-73c6-b50d-102bdd360d83
3. Fund your broker account. You can start with as little as $100 USD. Only trade with money you can afford to lose.
4. Download the Signal Vault app: search "Signal Vault" in the App Store (iPhone) or Google Play (Android).
5. Show up every day. Read the updates, ask questions and learn with the group.

See you in the group,
The Breakaway Academy team

P.S. Want one-on-one help? Our $297 Private mentorship: https://breakaway.info/challenge#membership

Trading involves risk and you can lose some or all of your money. Nothing in this email is financial advice.
You signed up at breakaway.info/challenge. Reply "unsubscribe" to stop these emails.`;

async function send(to, name) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.RESEND_FROM,
      to: [to],
      subject: SUBJECT,
      html: html.replaceAll("{{first_name}}", esc(firstName(name))),
      text: TEXTS[campaignName](name),
      ...(at ? { scheduled_at: new Date(at).toISOString() } : {}),
      headers: { "List-Unsubscribe": `<mailto:${env.RESEND_FROM.match(/<(.+)>/)?.[1] || env.RESEND_FROM}?subject=unsubscribe>` },
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${body.message || JSON.stringify(body)}`);
  return body.id;
}

if (!sendAll) {
  const id = await send(testTo, "Marvin");
  console.log(`Test sent to ${testTo} (id ${id})`);
  process.exit(0);
}

const r = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/challenge_members?select=name,email,status&order=created_at`, {
  headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` },
});
let members = (await r.json()).filter((m) => m.status !== "inactive");
if (CAMPAIGNS[campaignName].skipClassRegistered) {
  const cr = await fetch(`${env.VITE_SUPABASE_URL}/rest/v1/class_registrations?select=email`, {
    headers: { apikey: env.SUPABASE_SERVICE_ROLE_KEY, Authorization: `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}` },
  });
  const registered = new Set((await cr.json()).map((x) => x.email.toLowerCase()));
  const before = members.length;
  members = members.filter((m) => !registered.has(m.email.toLowerCase()));
  console.log(`Skipping ${before - members.length} already registered for the class.`);
}
const already = new Set(existsSync(LOG) ? readFileSync(LOG, "utf8").split("\n").filter(Boolean) : []);
const todo = members.filter((m) => !already.has(m.email.toLowerCase()));
console.log(`${members.length} enrollees, ${todo.length} not yet sent.`);
const rl = createInterface({ input: process.stdin, output: process.stdout });
const when = at ? ` scheduled for ${new Date(at).toISOString()}` : " now";
if (!args.includes("--yes") && (await rl.question(`Send "${SUBJECT}" to ${todo.length} people${when}? Type yes: `)).trim() !== "yes") process.exit(0);
rl.close();
let ok = 0, fail = 0;
for (const m of todo) {
  try { await send(m.email, m.name); appendFileSync(LOG, m.email.toLowerCase() + "\n"); ok++; }
  catch (e) { console.error(`Failed ${m.email}: ${e.message}`); fail++; }
  await new Promise((r) => setTimeout(r, 600)); // stay under Resend's rate limit
}
console.log(`Done: ${ok} ${at ? "scheduled" : "sent"}, ${fail} failed.`);

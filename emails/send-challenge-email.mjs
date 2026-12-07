// Send a challenge email to enrollees through Resend.
//
//   node emails/send-challenge-email.mjs --test someone@example.com   # one test email
//   node emails/send-challenge-email.mjs --all                         # every enrollee (asks to confirm)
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

const SUBJECT = "Day one is here. Join us in Telegram 🚀";
const TEMPLATE = join(root, "emails/challenge-week-1.html");
const LOG = join(root, "emails/sent-challenge-week-1.log");

const args = process.argv.slice(2);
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
const textVersion = (name) => `Day one is here, ${firstName(name)}. Let's get going.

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
      text: textVersion(name),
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
const members = (await r.json()).filter((m) => m.status !== "inactive");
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

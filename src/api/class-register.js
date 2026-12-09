import { db, cleanText } from './_lib/challenge.js';
import { sendClassConfirmation } from './_lib/class-email.js';
import { scheduleClassSequence } from './_lib/class-sequence.js';

// Free seat reservation for the 2-Day Online Trading Introduction Class
// (breakaway.info/events/join). Saves name, email and phone and emails the
// class details; the page then shows the thank-you page.

const CLASS_SLUG = 'intro-2026-12';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }
  const body = req.body || {};

  // Honeypot: pretend success so bots don't learn the submission failed.
  if (body.website) {
    res.status(200).json({ ok: true });
    return;
  }

  const name = cleanText(body.name);
  const email = cleanText(body.email).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const digits = phone.replace(/\D/g, '');

  if (!name || !email || !phone) {
    res.status(400).json({ ok: false, error: 'Please fill in your name, email and phone number.' });
    return;
  }
  if (!EMAIL_RE.test(email)) {
    res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    return;
  }
  if (digits.length < 7 || digits.length > 15 || !/^\+?[\d\s().-]+$/.test(phone)) {
    res.status(400).json({ ok: false, error: 'Please enter a valid phone number.' });
    return;
  }
  if (body.terms_ack !== true) {
    res.status(400).json({ ok: false, error: 'Please accept the terms and risk disclosure.' });
    return;
  }

  let isNew = false;
  try {
    const { data: existing } = await db(
      `class_registrations?select=id&class_slug=eq.${CLASS_SLUG}&email=eq.${encodeURIComponent(email)}&limit=1`,
    );
    isNew = !existing || existing.length === 0;
    await db('class_registrations?on_conflict=class_slug,email', {
      method: 'POST',
      body: { class_slug: CLASS_SLUG, name, email, phone, terms_ack: true, updated_at: new Date().toISOString() },
      prefer: 'resolution=merge-duplicates,return=minimal',
    });
  } catch (err) {
    console.error('class-register failed', err.message, err.details);
    res.status(500).json({ ok: false, error: 'Could not reserve your seat. Please try again.' });
    return;
  }
  // Registering twice with the same email doesn't send a second email.
  // New sign-ups also get the follow-up and event-day reminders scheduled.
  if (isNew) {
    await sendClassConfirmation({ name, email });
    await scheduleClassSequence({ name, email });
  }
  res.status(200).json({ ok: true });
}

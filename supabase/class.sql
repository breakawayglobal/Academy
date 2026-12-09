-- 2-Day Online Trading Introduction Class (breakaway.info/events) — Breakaway Academy.
-- Run once in the Supabase SQL Editor for the Academy project. Safe to re-run.

-- Free seat reservations from /class/join. One row per email per class.
create table if not exists class_registrations (
  id uuid primary key default gen_random_uuid(),
  class_slug text not null default 'intro-2026-12',
  name text not null,
  email text not null,
  phone text not null,
  terms_ack boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (class_slug, email)
);
create index if not exists class_registrations_created_at_idx on class_registrations (created_at desc);

-- Only the server (service role) reads or writes this table.
alter table class_registrations enable row level security;

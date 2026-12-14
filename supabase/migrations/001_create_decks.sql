-- 001: decks table (ticket 03). Safe to re-run.
-- Run in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  -- 100 = DECK_NAME_MAX in src/lib/validation.ts; change both together.
  name text not null check (char_length(name) between 1 and 100),
  created_at timestamptz not null default now()
);

-- RLS on with no policies: the public anon key cannot read or write this
-- table. The app's server-only secret key bypasses RLS, so it still works.
alter table public.decks enable row level security;

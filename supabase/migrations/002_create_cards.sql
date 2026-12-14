-- 002: cards table (ticket 04). Safe to re-run. Requires 001 (decks).
-- Run in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  -- 200 = CARD_TEXT_MAX in src/lib/validation.ts; change both together.
  front text not null check (char_length(front) between 1 and 200),
  back  text not null check (char_length(back)  between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz not null default now()
);

create index if not exists cards_deck_id_idx on public.cards (deck_id);

-- RLS on with no policies, same as decks: only the server's secret key can
-- read or write.
alter table public.cards enable row level security;

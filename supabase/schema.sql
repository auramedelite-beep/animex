-- ============================================================================
-- ANIME CLASH: Hidden Power — Supabase PostgreSQL Schema & Security Policies
-- Run this in your Supabase SQL Editor to enable Auth Profiles, Match History,
-- Ranked Leaderboard, Card Collection, and Server-Verified PvP Rooms.
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Player Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null default 'Challenger',
  avatar_url text,
  xp integer not null default 0,
  level integer not null default 1,
  rank_points integer not null default 1000,
  coins integer not null default 500,
  wins integer not null default 0,
  losses integer not null default 0,
  draws integer not null default 0,
  win_streak integer not null default 0,
  best_streak integer not null default 0,
  unlocked_cards text[] not null default array[
    'aot-jean','aot-reiner','bleach-rukia','bleach-grimmjow',
    'db-bardock','db-android18','naruto-rocklee','naruto-hinata',
    'op-nami','op-usopp'
  ],
  achievements text[] not null default array[]::text[],
  last_daily_claim timestamptz,
  daily_streak integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create profile on Google OAuth / Sign Up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'Anime Fighter'),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Match History
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references public.profiles(id) on delete cascade,
  opponent_name text not null,
  mode text not null check (mode in ('ai_easy','ai_normal','ai_hard','ai_expert','pvp_friend','ranked')),
  result text not null check (result in ('win','loss','draw')),
  player_score integer not null,
  opponent_score integer not null,
  xp_earned integer not null default 0,
  rank_delta integer not null default 0,
  rounds_summary jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.matches enable row level security;

create policy "Users can view own matches"
  on public.matches for select using (auth.uid() = player_id);

create policy "Users can insert own matches"
  on public.matches for insert with check (auth.uid() = player_id);

drop policy if exists "Users can delete own matches" on public.matches;
create policy "Users can delete own matches"
  on public.matches for delete using (auth.uid() = player_id);
grant delete on public.matches to authenticated;

-- 3. Online Multiplayer Rooms (Server-Verified Hidden Cards & Choices)
create table if not exists public.battle_rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  host_id uuid not null references public.profiles(id) on delete cascade,
  guest_id uuid references public.profiles(id) on delete set null,
  host_name text not null,
  guest_name text,
  status text not null default 'waiting' check (status in ('waiting','active','finished')),
  current_round integer not null default 1,
  max_rounds integer not null default 5,
  host_score integer not null default 0,
  guest_score integer not null default 0,
  -- Server-generated round cards (hidden cards are NOT exposed to clients until lock-in)
  round_state jsonb not null default '{}'::jsonb,
  host_choice text check (host_choice in ('visible','hidden')),
  guest_choice text check (guest_choice in ('visible','hidden')),
  round_deadline timestamptz,
  last_resolution jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.battle_rooms enable row level security;

drop policy if exists "Anyone authenticated can read rooms" on public.battle_rooms;
create policy "Anyone authenticated can read rooms"
  on public.battle_rooms for select to authenticated using (true);

drop policy if exists "Authenticated users can create rooms" on public.battle_rooms;
create policy "Authenticated users can create rooms"
  on public.battle_rooms for insert to authenticated with check (auth.uid() = host_id);

drop policy if exists "Participants can update room" on public.battle_rooms;
create policy "Participants can update room"
  on public.battle_rooms for update to authenticated using (
    auth.uid() = host_id or auth.uid() = guest_id or guest_id is null
  );

grant usage on schema public to anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select, insert on public.matches to authenticated;
grant select, insert, update on public.battle_rooms to authenticated;

-- Enable Realtime for battle_rooms
alter publication supabase_realtime add table public.battle_rooms;

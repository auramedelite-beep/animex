-- Additive, server-authoritative Friend vs Friend multiplayer migration.
-- Existing battle_rooms rows are retained; client access to the unsafe legacy
-- room API is revoked after the new private tables and RPCs are installed.
-- Apply after schema.sql, then deploy functions/friend-match and redeploy
-- functions/resolve-round to disable the obsolete endpoint.

create extension if not exists pgcrypto;

create table if not exists public.friend_match_card_catalog (
  card_id text primary key,
  anime text not null,
  power smallint not null check (power between 10 and 200)
);

create table if not exists public.friend_matches (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique,
  host_id uuid not null references auth.users(id) on delete cascade,
  guest_id uuid references auth.users(id) on delete set null,
  host_name text not null,
  host_avatar_url text,
  guest_name text,
  guest_avatar_url text,
  anime_filter text not null check (
    anime_filter in (
      'Attack on Titan','Bleach','Dragon Ball','Naruto','One Piece',
      'Solo Leveling','Hunter x Hunter','Black Clover','Demon Slayer'
    )
  ),
  status text not null default 'waiting' check (
    status in ('waiting','ready','starting','round_active','round_result','finished','cancelled','aborted')
  ),
  current_round integer not null default 0 check (current_round >= 0),
  host_score integer not null default 0 check (host_score >= 0),
  guest_score integer not null default 0 check (guest_score >= 0),
  state_version bigint not null default 1 check (state_version > 0),
  start_at timestamptz,
  round_id uuid,
  round_started_at timestamptz,
  round_deadline timestamptz,
  result_deadline timestamptz,
  used_card_ids text[] not null default '{}'::text[],
  winner_id uuid references auth.users(id) on delete set null,
  finish_reason text,
  stats_awarded boolean not null default false,
  rematch_match_id uuid references public.friend_matches(id) on delete set null,
  created_at timestamptz not null default clock_timestamp(),
  updated_at timestamptz not null default clock_timestamp(),
  check (guest_id is null or guest_id <> host_id)
);

alter table public.friend_matches
  drop constraint if exists friend_matches_anime_filter_check;
alter table public.friend_matches
  add constraint friend_matches_anime_filter_check
  check (
    anime_filter in (
      'Attack on Titan','Bleach','Dragon Ball','Naruto','One Piece',
      'Solo Leveling','Hunter x Hunter','Black Clover','Demon Slayer'
    )
  );

update public.friend_matches
set anime_filter = 'Attack on Titan',
    updated_at = clock_timestamp()
where anime_filter = 'Random'
  and status in ('waiting','ready','starting','round_active','round_result');

create table if not exists public.friend_match_players (
  match_id uuid not null references public.friend_matches(id) on delete cascade,
  player_id uuid not null references auth.users(id) on delete cascade,
  seat text not null check (seat in ('host','guest')),
  ready boolean not null default false,
  connected boolean not null default true,
  last_seen_at timestamptz not null default clock_timestamp(),
  disconnected_at timestamptz,
  reconnect_deadline timestamptz,
  rematch_requested boolean not null default false,
  rematch_requested_at timestamptz,
  active boolean not null default true,
  joined_at timestamptz not null default clock_timestamp(),
  primary key (match_id, player_id),
  unique (match_id, seat)
);

create unique index if not exists friend_match_one_active_per_player
  on public.friend_match_players(player_id) where active;

create table if not exists public.friend_match_rounds (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.friend_matches(id) on delete cascade,
  round_number integer not null check (round_number > 0),
  status text not null check (status in ('active','result')),
  started_at timestamptz not null,
  deadline timestamptz not null,
  result_deadline timestamptz,
  host_visible_card_id text not null references public.friend_match_card_catalog(card_id),
  host_hidden_card_id text not null references public.friend_match_card_catalog(card_id),
  guest_visible_card_id text not null references public.friend_match_card_catalog(card_id),
  guest_hidden_card_id text not null references public.friend_match_card_catalog(card_id),
  host_choice text check (host_choice in ('visible','hidden')),
  guest_choice text check (guest_choice in ('visible','hidden')),
  host_auto_selected boolean not null default false,
  guest_auto_selected boolean not null default false,
  host_choice_at timestamptz,
  guest_choice_at timestamptz,
  host_acknowledged boolean not null default false,
  guest_acknowledged boolean not null default false,
  opened_state_version bigint not null default 1,
  result jsonb,
  resolved_at timestamptz,
  unique (match_id, round_number),
  unique (id, match_id)
);

alter table public.friend_matches
  drop constraint if exists friend_matches_round_id_fkey;
alter table public.friend_matches
  add constraint friend_matches_round_id_fkey
  foreign key (round_id, id)
  references public.friend_match_rounds(id, match_id)
  deferrable initially deferred;

create table if not exists public.friend_match_events (
  event_id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.friend_matches(id) on delete cascade,
  round_id uuid,
  player_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  state_version bigint not null,
  created_at timestamptz not null default clock_timestamp(),
  unique (match_id, state_version)
);

create table if not exists public.friend_match_requests (
  player_id uuid not null references auth.users(id) on delete cascade,
  request_id uuid not null,
  action text not null,
  response jsonb,
  created_at timestamptz not null default clock_timestamp(),
  primary key (player_id, request_id)
);

create table if not exists public.friend_match_rewards (
  match_id uuid not null references public.friend_matches(id) on delete cascade,
  player_id uuid not null references auth.users(id) on delete cascade,
  xp_earned integer not null,
  rank_delta integer not null,
  achievements text[] not null default '{}'::text[],
  primary key (match_id, player_id)
);

alter table public.friend_match_card_catalog enable row level security;
alter table public.friend_matches enable row level security;
alter table public.friend_match_players enable row level security;
alter table public.friend_match_rounds enable row level security;
alter table public.friend_match_events enable row level security;
alter table public.friend_match_requests enable row level security;
alter table public.friend_match_rewards enable row level security;

revoke all on public.friend_match_card_catalog from anon, authenticated;
revoke all on public.friend_matches from anon, authenticated;
revoke all on public.friend_match_players from anon, authenticated;
revoke all on public.friend_match_rounds from anon, authenticated;
revoke all on public.friend_match_events from anon, authenticated;
revoke all on public.friend_match_requests from anon, authenticated;
revoke all on public.friend_match_rewards from anon, authenticated;

drop policy if exists "Anyone authenticated can read rooms" on public.battle_rooms;
drop policy if exists "Authenticated users can create rooms" on public.battle_rooms;
drop policy if exists "Participants can update room" on public.battle_rooms;
revoke all on public.battle_rooms from anon, authenticated;

drop policy if exists "Users can insert own matches" on public.matches;
drop policy if exists "Users can insert non PvP matches" on public.matches;
create policy "Users can insert non PvP matches"
  on public.matches
  for insert
  to authenticated
  with check (auth.uid() = player_id and mode <> 'pvp_friend');

drop policy if exists "Users can view own matches" on public.matches;
create policy "Users can view own matches"
  on public.matches
  for select
  to authenticated
  using (auth.uid() = player_id);

drop policy if exists "Users can delete own matches" on public.matches;
create policy "Users can delete own matches"
  on public.matches
  for delete
  to authenticated
  using (auth.uid() = player_id);

grant select, insert, delete on public.matches to authenticated;

create or replace function public.friend_match_is_participant(p_match_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select auth.uid() is not null and exists (
    select 1
    from public.friend_match_players p
    where p.match_id = p_match_id and p.player_id = auth.uid()
  );
$$;

revoke all on function public.friend_match_is_participant(uuid) from public, anon;
grant execute on function public.friend_match_is_participant(uuid) to authenticated;

grant select on public.friend_match_events to authenticated;
drop policy if exists "Match participants can read safe events" on public.friend_match_events;
create policy "Match participants can read safe events"
  on public.friend_match_events
  for select
  to authenticated
  using (public.friend_match_is_participant(match_id));

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (
       select 1 from pg_publication_tables
       where pubname = 'supabase_realtime'
         and schemaname = 'public'
         and tablename = 'friend_match_events'
     ) then
    alter publication supabase_realtime add table public.friend_match_events;
  end if;
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and exists (
       select 1 from pg_publication_tables
       where pubname = 'supabase_realtime'
         and schemaname = 'public'
         and tablename = 'battle_rooms'
     ) then
    alter publication supabase_realtime drop table public.battle_rooms;
  end if;
end;
$$;

create or replace function public.friend_match_save_request(
  p_player_id uuid,
  p_request_id uuid,
  p_response jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  update public.friend_match_requests
  set response = p_response
  where player_id = p_player_id and request_id = p_request_id;
  return p_response;
end;
$$;

create or replace function public.friend_match_emit(
  p_match_id uuid,
  p_player_id uuid,
  p_event_type text,
  p_round_id uuid default null
)
returns bigint
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_version bigint;
begin
  update public.friend_matches
  set state_version = state_version + 1,
      updated_at = clock_timestamp()
  where id = p_match_id
  returning state_version into v_version;

  if v_version is null then
    raise exception 'Match not found';
  end if;

  insert into public.friend_match_events (
    match_id, round_id, player_id, event_type, state_version
  ) values (
    p_match_id, p_round_id, p_player_id, p_event_type, v_version
  );

  return v_version;
end;
$$;

create or replace function public.friend_match_open_round(p_match_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_match public.friend_matches%rowtype;
  v_cards text[];
  v_round_id uuid := gen_random_uuid();
  v_now timestamptz := clock_timestamp();
  v_version bigint;
begin
  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;

  if not found or v_match.status not in ('starting','round_result') then
    return null;
  end if;

  select array_agg(card_id order by random_key) into v_cards
  from (
    select card_id, gen_random_uuid() as random_key
    from public.friend_match_card_catalog
    where anime = v_match.anime_filter
      and not (card_id = any(v_match.used_card_ids))
    order by random_key
    limit 4
  ) selected;

  if coalesce(cardinality(v_cards), 0) < 4 then
    select array_agg(card_id order by random_key) into v_cards
    from (
      select card_id, gen_random_uuid() as random_key
      from public.friend_match_card_catalog
      where anime = v_match.anime_filter
      order by random_key
      limit 4
    ) selected;
  end if;

  if coalesce(cardinality(v_cards), 0) <> 4 then
    raise exception 'Not enough cards are available for this anime filter';
  end if;

  insert into public.friend_match_rounds (
    id, match_id, round_number, status, started_at, deadline,
    host_visible_card_id, host_hidden_card_id,
    guest_visible_card_id, guest_hidden_card_id
  ) values (
    v_round_id, p_match_id, v_match.current_round + 1, 'active',
    v_now, v_now + interval '20 seconds',
    v_cards[1], v_cards[2], v_cards[3], v_cards[4]
  );

  update public.friend_matches
  set status = 'round_active',
      current_round = current_round + 1,
      round_id = v_round_id,
      round_started_at = v_now,
      round_deadline = v_now + interval '20 seconds',
      result_deadline = null,
      start_at = null,
      used_card_ids = used_card_ids || v_cards
  where id = p_match_id;

  v_version := public.friend_match_emit(p_match_id, null, 'round_started', v_round_id);
  update public.friend_match_rounds
  set opened_state_version = v_version
  where id = v_round_id;
  return v_round_id;
end;
$$;

create or replace function public.friend_match_resolve_round(
  p_match_id uuid,
  p_round_id uuid,
  p_actor_id uuid default null,
  p_force_timeout boolean default false
)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_match public.friend_matches%rowtype;
  v_round public.friend_match_rounds%rowtype;
  v_host_card public.friend_match_card_catalog%rowtype;
  v_guest_card public.friend_match_card_catalog%rowtype;
  v_host_choice text;
  v_guest_choice text;
  v_host_auto boolean;
  v_guest_auto boolean;
  v_host_total integer;
  v_guest_total integer;
  v_winner_id uuid;
  v_result jsonb;
  v_now timestamptz := clock_timestamp();
begin
  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;

  if not found or v_match.status <> 'round_active' or v_match.round_id <> p_round_id then
    return false;
  end if;

  select * into v_round
  from public.friend_match_rounds
  where id = p_round_id and match_id = p_match_id
  for update;

  if not found or v_round.status <> 'active' then
    return false;
  end if;

  if v_round.deadline > v_now and not p_force_timeout
     and (v_round.host_choice is null or v_round.guest_choice is null) then
    return false;
  end if;

  v_host_choice := coalesce(v_round.host_choice, 'visible');
  v_guest_choice := coalesce(v_round.guest_choice, 'visible');
  v_host_auto := v_round.host_choice is null;
  v_guest_auto := v_round.guest_choice is null;

  select * into v_host_card
  from public.friend_match_card_catalog
  where card_id = case v_host_choice
    when 'visible' then v_round.host_visible_card_id
    else v_round.host_hidden_card_id
  end;
  select * into v_guest_card
  from public.friend_match_card_catalog
  where card_id = case v_guest_choice
    when 'visible' then v_round.guest_visible_card_id
    else v_round.guest_hidden_card_id
  end;

  v_host_total := v_host_card.power;
  v_guest_total := v_guest_card.power;

  if v_host_total > v_guest_total then
    v_winner_id := v_match.host_id;
    update public.friend_matches set host_score = host_score + 1 where id = p_match_id;
  elsif v_guest_total > v_host_total then
    v_winner_id := v_match.guest_id;
    update public.friend_matches set guest_score = guest_score + 1 where id = p_match_id;
  end if;

  v_result := jsonb_build_object(
    'roundNumber', v_round.round_number,
    'winnerId', v_winner_id,
    'host', jsonb_build_object(
      'cardId', case v_host_choice when 'visible' then v_round.host_visible_card_id else v_round.host_hidden_card_id end,
      'choice', v_host_choice,
      'autoSelected', v_host_auto,
      'power', v_host_total
    ),
    'guest', jsonb_build_object(
      'cardId', case v_guest_choice when 'visible' then v_round.guest_visible_card_id else v_round.guest_hidden_card_id end,
      'choice', v_guest_choice,
      'autoSelected', v_guest_auto,
      'power', v_guest_total
    ),
    'hostScore', case when v_host_total > v_guest_total then v_match.host_score + 1 else v_match.host_score end,
    'guestScore', case when v_guest_total > v_host_total then v_match.guest_score + 1 else v_match.guest_score end
  );

  update public.friend_match_rounds
  set status = 'result',
      host_choice = v_host_choice,
      guest_choice = v_guest_choice,
      host_auto_selected = v_host_auto,
      guest_auto_selected = v_guest_auto,
      host_choice_at = coalesce(host_choice_at, v_round.deadline),
      guest_choice_at = coalesce(guest_choice_at, v_round.deadline),
      result = v_result,
      resolved_at = v_now,
      result_deadline = v_now + interval '8 seconds'
  where id = p_round_id;

  update public.friend_matches
  set status = 'round_result',
      round_deadline = null,
      result_deadline = v_now + interval '8 seconds'
  where id = p_match_id;

  perform public.friend_match_emit(p_match_id, p_actor_id, 'round_revealed', p_round_id);
  return true;
end;
$$;

create or replace function public.friend_match_finalize(
  p_match_id uuid,
  p_winner_id uuid,
  p_finish_reason text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_match public.friend_matches%rowtype;
  v_player record;
  v_opponent_id uuid;
  v_opponent_name text;
  v_result text;
  v_base_xp integer;
  v_rank_delta integer;
  v_xp_earned integer;
  v_xp integer;
  v_level integer;
  v_preview_xp integer;
  v_preview_level integer;
  v_streak integer;
  v_best_streak integer;
  v_achievements text[];
  v_earned text[];
  v_round_history jsonb;
  v_player_history jsonb;
  v_used_hidden boolean;
begin
  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;

  if not found or v_match.status in ('finished','cancelled','aborted') then
    return;
  end if;

  if p_winner_id is not null
     and p_winner_id <> v_match.host_id
     and p_winner_id is distinct from v_match.guest_id then
    raise exception 'Winner is not a participant';
  end if;

  if p_winner_id is null then
    v_result := 'draw';
  end if;

  select coalesce(jsonb_agg(result order by round_number), '[]'::jsonb)
    into v_round_history
  from public.friend_match_rounds
  where match_id = p_match_id and status = 'result';

  update public.friend_matches
  set status = 'finished',
      winner_id = p_winner_id,
      finish_reason = p_finish_reason,
      round_deadline = null,
      result_deadline = null,
      stats_awarded = true
  where id = p_match_id;

  update public.friend_match_players
  set active = false,
      ready = false
  where match_id = p_match_id;

  for v_player in
    select p.player_id, p.seat, profile.username, profile.xp, profile.level,
           profile.rank_points, profile.wins, profile.losses, profile.draws,
           profile.win_streak, profile.best_streak, profile.achievements
    from public.friend_match_players p
    join public.profiles profile on profile.id = p.player_id
    where p.match_id = p_match_id
    order by p.seat
  loop
    v_opponent_id := case when v_player.player_id = v_match.host_id
      then v_match.guest_id else v_match.host_id end;
    v_opponent_name := case when v_player.seat = 'host'
      then v_match.guest_name else v_match.host_name end;
    v_result := case
      when p_winner_id is null then 'draw'
      when v_player.player_id = p_winner_id then 'win'
      else 'loss'
    end;
    v_base_xp := case v_result when 'win' then 120 when 'draw' then 70 else 45 end;
    v_rank_delta := case v_result when 'win' then 28 when 'draw' then 4 else -16 end;
    v_achievements := coalesce(v_player.achievements, '{}'::text[]);
    v_earned := '{}'::text[];
    v_streak := case when v_result = 'win' then v_player.win_streak + 1 else 0 end;
    v_best_streak := greatest(v_player.best_streak, v_streak);
    v_used_hidden := exists (
      select 1
      from public.friend_match_rounds r
      where r.match_id = p_match_id
        and r.status = 'result'
        and r.result #>> array[
          case when v_player.seat = 'host' then 'host' else 'guest' end,
          'choice'
        ] = 'hidden'
    );

    if v_result = 'win' and not ('first_victory' = any(v_achievements)) then
      v_earned := array_append(v_earned, 'first_victory');
    end if;
    if v_result = 'win' and v_used_hidden
       and not ('hidden_gambler' = any(v_achievements)) then
      v_earned := array_append(v_earned, 'hidden_gambler');
    end if;
    if v_best_streak >= 3 and not ('streak_3' = any(v_achievements)) then
      v_earned := array_append(v_earned, 'streak_3');
    end if;

    v_preview_xp := v_player.xp + v_base_xp;
    v_preview_level := v_player.level;
    while v_preview_xp >= v_preview_level * 250 loop
      v_preview_xp := v_preview_xp - v_preview_level * 250;
      v_preview_level := v_preview_level + 1;
    end loop;
    if v_preview_level >= 5 and not ('level_5' = any(v_achievements)) then
      v_earned := array_append(v_earned, 'level_5');
    end if;

    v_xp_earned := v_base_xp
      + case when 'first_victory' = any(v_earned) then 100 else 0 end
      + case when 'hidden_gambler' = any(v_earned) then 120 else 0 end
      + case when 'streak_3' = any(v_earned) then 250 else 0 end
      + case when 'level_5' = any(v_earned) then 300 else 0 end;
    v_xp := v_player.xp + v_xp_earned;
    v_level := v_player.level;
    while v_xp >= v_level * 250 loop
      v_xp := v_xp - v_level * 250;
      v_level := v_level + 1;
    end loop;
    v_achievements := v_achievements || v_earned;

    update public.profiles
    set xp = v_xp,
        level = v_level,
        rank_points = greatest(0, rank_points + v_rank_delta),
        wins = wins + case when v_result = 'win' then 1 else 0 end,
        losses = losses + case when v_result = 'loss' then 1 else 0 end,
        draws = draws + case when v_result = 'draw' then 1 else 0 end,
        win_streak = v_streak,
        best_streak = v_best_streak,
        achievements = v_achievements,
        updated_at = clock_timestamp()
    where id = v_player.player_id;

    select coalesce(jsonb_agg(
      jsonb_build_object(
        'roundNumber', r.round_number,
        'playerCardId', r.result #>> array[
          case when v_player.seat = 'host' then 'host' else 'guest' end,
          'cardId'
        ],
        'opponentCardId', r.result #>> array[
          case when v_player.seat = 'host' then 'guest' else 'host' end,
          'cardId'
        ],
        'playerChoice', r.result #>> array[
          case when v_player.seat = 'host' then 'host' else 'guest' end,
          'choice'
        ],
        'opponentChoice', r.result #>> array[
          case when v_player.seat = 'host' then 'guest' else 'host' end,
          'choice'
        ],
        'playerPower', r.result #>> array[
          case when v_player.seat = 'host' then 'host' else 'guest' end,
          'power'
        ],
        'opponentPower', r.result #>> array[
          case when v_player.seat = 'host' then 'guest' else 'host' end,
          'power'
        ],
        'winnerId', r.result->>'winnerId'
      ) order by r.round_number
    ), '[]'::jsonb)
    into v_player_history
    from public.friend_match_rounds r
    where r.match_id = p_match_id and r.status = 'result';

    insert into public.matches (
      player_id, opponent_name, mode, result, player_score,
      opponent_score, xp_earned, rank_delta, rounds_summary
    ) values (
      v_player.player_id, coalesce(v_opponent_name, 'Opponent'), 'pvp_friend',
      v_result,
      case when v_player.seat = 'host' then v_match.host_score else v_match.guest_score end,
      case when v_player.seat = 'host' then v_match.guest_score else v_match.host_score end,
      v_xp_earned, v_rank_delta, v_player_history
    );

    insert into public.friend_match_rewards (
      match_id, player_id, xp_earned, rank_delta, achievements
    ) values (
      p_match_id, v_player.player_id, v_xp_earned, v_rank_delta, v_earned
    ) on conflict (match_id, player_id) do nothing;
  end loop;

  perform public.friend_match_emit(p_match_id, null, 'match_finished', v_match.round_id);
end;
$$;

create or replace function public.friend_match_process_state(
  p_match_id uuid,
  p_player_id uuid
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_match public.friend_matches%rowtype;
  v_player record;
  v_current public.friend_match_players%rowtype;
  v_expired uuid[];
  v_now timestamptz := clock_timestamp();
  v_reconnected boolean;
begin
  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;
  if not found then
    raise exception 'Match not found';
  end if;

  if not exists (
    select 1 from public.friend_match_players
    where match_id = p_match_id and player_id = p_player_id
  ) then
    raise exception 'Player is not a match participant';
  end if;

  for v_player in
    select player_id
    from public.friend_match_players
    where match_id = p_match_id
      and active
      and connected
      and last_seen_at < v_now - interval '15 seconds'
    order by seat
    for update
  loop
    update public.friend_match_players
    set connected = false,
        disconnected_at = v_now,
        reconnect_deadline = v_now + interval '30 seconds'
    where match_id = p_match_id and player_id = v_player.player_id;
    perform public.friend_match_emit(p_match_id, v_player.player_id, 'player_disconnected', v_match.round_id);
  end loop;

  select coalesce(array_agg(player_id), '{}'::uuid[])
    into v_expired
  from public.friend_match_players
  where match_id = p_match_id
    and active
    and not connected
    and reconnect_deadline <= v_now;

  if cardinality(v_expired) > 0 and v_match.status not in ('finished','cancelled','aborted') then
    if v_match.current_round = 0 and v_match.status in ('waiting','ready') then
      update public.friend_match_players
      set active = false
      where match_id = p_match_id;
      update public.friend_matches
      set status = 'cancelled', finish_reason = 'lobby_timeout'
      where id = p_match_id;
      perform public.friend_match_emit(p_match_id, null, 'room_cancelled', v_match.round_id);
    elsif cardinality(v_expired) > 1 then
      perform public.friend_match_finalize(p_match_id, null, 'double_disconnect');
    else
      perform public.friend_match_finalize(
        p_match_id,
        case when v_expired[1] = v_match.host_id then v_match.guest_id else v_match.host_id end,
        'disconnect_forfeit'
      );
    end if;
  end if;

  select * into v_match
  from public.friend_matches
  where id = p_match_id;

  select * into v_current
  from public.friend_match_players
  where match_id = p_match_id and player_id = p_player_id
  for update;

  if v_match.status not in ('finished','cancelled','aborted') and v_current.active then
    v_reconnected := not v_current.connected;
    update public.friend_match_players
    set connected = true,
        last_seen_at = v_now,
        disconnected_at = null,
        reconnect_deadline = null
    where match_id = p_match_id and player_id = p_player_id;
    if v_reconnected then
      perform public.friend_match_emit(p_match_id, p_player_id, 'player_reconnected', v_match.round_id);
    end if;
  end if;

  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;

  if v_match.status = 'starting' and v_match.start_at <= v_now then
    perform public.friend_match_open_round(p_match_id);
  elsif v_match.status = 'round_active' and v_match.round_deadline <= v_now then
    perform public.friend_match_resolve_round(p_match_id, v_match.round_id, null, true);
  end if;

  select * into v_match
  from public.friend_matches
  where id = p_match_id
  for update;

  if v_match.status = 'round_result' and (
    (select host_acknowledged and guest_acknowledged
     from public.friend_match_rounds
     where id = v_match.round_id and match_id = p_match_id)
    or v_match.result_deadline <= v_now
  ) then
    if v_match.host_score >= 3 then
      perform public.friend_match_finalize(p_match_id, v_match.host_id, 'score');
    elsif v_match.guest_score >= 3 then
      perform public.friend_match_finalize(p_match_id, v_match.guest_id, 'score');
    else
      perform public.friend_match_open_round(p_match_id);
    end if;
  end if;
end;
$$;

create or replace function public.friend_match_state(
  p_player_id uuid,
  p_match_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_match public.friend_matches%rowtype;
  v_me public.friend_match_players%rowtype;
  v_opponent public.friend_match_players%rowtype;
  v_round public.friend_match_rounds%rowtype;
  v_history jsonb;
  v_reward jsonb;
  v_now timestamptz;
  v_role text;
  v_own_cards jsonb;
  v_opponent_selected boolean := false;
begin
  perform public.friend_match_process_state(p_match_id, p_player_id);

  select * into v_match
  from public.friend_matches
  where id = p_match_id;
  if not found then
    raise exception 'Match not found';
  end if;

  select * into v_me
  from public.friend_match_players
  where match_id = p_match_id and player_id = p_player_id;
  if not found then
    raise exception 'Player is not a match participant';
  end if;

  v_role := v_me.seat;
  select * into v_opponent
  from public.friend_match_players
  where match_id = p_match_id
    and seat = case when v_role = 'host' then 'guest' else 'host' end;

  if v_match.round_id is not null then
    select * into v_round
    from public.friend_match_rounds
    where id = v_match.round_id and match_id = p_match_id;
    if found then
      if v_round.status = 'result' then
        v_own_cards := case when v_role = 'host'
          then jsonb_build_object('visibleCardId', v_round.host_visible_card_id, 'hiddenCardId', v_round.host_hidden_card_id)
          else jsonb_build_object('visibleCardId', v_round.guest_visible_card_id, 'hiddenCardId', v_round.guest_hidden_card_id)
        end;
        v_opponent_selected := true;
      else
        v_own_cards := case when v_role = 'host'
          then jsonb_build_object('visibleCardId', v_round.host_visible_card_id, 'hiddenCardId', v_round.host_hidden_card_id)
          else jsonb_build_object('visibleCardId', v_round.guest_visible_card_id, 'hiddenCardId', v_round.guest_hidden_card_id)
        end;
        v_opponent_selected := case when v_role = 'host'
          then v_round.guest_choice is not null
          else v_round.host_choice is not null
        end;
      end if;
    end if;
  end if;

  select coalesce(jsonb_agg(result order by round_number), '[]'::jsonb)
    into v_history
  from public.friend_match_rounds
  where match_id = p_match_id and status = 'result';

  select jsonb_build_object(
    'xpEarned', xp_earned,
    'rankDelta', rank_delta,
    'achievements', achievements
  ) into v_reward
  from public.friend_match_rewards
  where match_id = p_match_id and player_id = p_player_id;

  v_now := clock_timestamp();
  return jsonb_build_object(
    'id', v_match.id,
    'matchId', v_match.id,
    'roomCode', v_match.room_code,
    'role', v_role,
    'status', v_match.status,
    'currentRound', v_match.current_round,
    'maxRounds', 5,
    'hostScore', v_match.host_score,
    'guestScore', v_match.guest_score,
    'stateVersion', v_match.state_version,
    'serverNow', v_now,
    'hostId', v_match.host_id,
    'guestId', v_match.guest_id,
    'hostName', v_match.host_name,
    'guestName', v_match.guest_name,
    'hostAvatarUrl', v_match.host_avatar_url,
    'guestAvatarUrl', v_match.guest_avatar_url,
    'startAt', v_match.start_at,
    'roundId', v_match.round_id,
    'roundStartedAt', v_match.round_started_at,
    'roundDeadline', v_match.round_deadline,
    'resultDeadline', v_match.result_deadline,
    'host', jsonb_build_object(
      'id', v_match.host_id,
      'name', v_match.host_name,
      'avatarUrl', v_match.host_avatar_url,
      'ready', coalesce((select ready from public.friend_match_players where match_id = p_match_id and seat = 'host'), false),
      'connected', coalesce((select connected from public.friend_match_players where match_id = p_match_id and seat = 'host'), false)
    ),
    'guest', case when v_match.guest_id is null then null else jsonb_build_object(
      'id', v_match.guest_id,
      'name', v_match.guest_name,
      'avatarUrl', v_match.guest_avatar_url,
      'ready', coalesce((select ready from public.friend_match_players where match_id = p_match_id and seat = 'guest'), false),
      'connected', coalesce((select connected from public.friend_match_players where match_id = p_match_id and seat = 'guest'), false)
    ) end,
    'meReady', v_me.ready,
    'opponentReady', coalesce(v_opponent.ready, false),
    'meConnected', v_me.connected,
    'opponentConnected', coalesce(v_opponent.connected, false),
    'ownCards', v_own_cards,
    'ownChoice', case when v_role = 'host' then v_round.host_choice else v_round.guest_choice end,
    'opponentHasSelected', v_opponent_selected,
    'meAcknowledged', case when v_role = 'host' then coalesce(v_round.host_acknowledged, false) else coalesce(v_round.guest_acknowledged, false) end,
    'opponentAcknowledged', case when v_role = 'host' then coalesce(v_round.guest_acknowledged, false) else coalesce(v_round.host_acknowledged, false) end,
    'roundResult', case when v_round.status = 'result' then v_round.result else null end,
    'history', v_history,
    'winnerId', v_match.winner_id,
    'finishReason', v_match.finish_reason,
    'rematchRequestedByMe', v_me.rematch_requested,
    'rematchRequestedByOpponent', coalesce(v_opponent.rematch_requested, false),
    'rematchMatchId', v_match.rematch_match_id,
    'reward', v_reward
  );
end;
$$;

create or replace function public.friend_match_generate_room_code()
returns text
language sql
volatile
security definer
set search_path = public, pg_temp
as $$
  select string_agg(
    substr(
      'ABCDEFGHJKLMNPQRSTUVWXYZ23456789',
      get_byte(decode(substr(gen_random_uuid()::text, 1, 2), 'hex'), 0) % 32 + 1,
      1
    ),
    ''
  )
  from generate_series(1, 6);
$$;

create or replace function public.friend_match_command(
  p_player_id uuid,
  p_request_id uuid,
  p_action text,
  p_match_id uuid default null,
  p_room_code text default null,
  p_round_id uuid default null,
  p_state_version bigint default null,
  p_payload jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_rows integer;
  v_existing_action text;
  v_existing_response jsonb;
  v_response jsonb;
  v_match public.friend_matches%rowtype;
  v_round public.friend_match_rounds%rowtype;
  v_profile public.profiles%rowtype;
  v_guest_profile public.profiles%rowtype;
  v_player public.friend_match_players%rowtype;
  v_other public.friend_match_players%rowtype;
  v_code text;
  v_new_match_id uuid;
  v_role text;
  v_choice text;
  v_now timestamptz;
  v_round_id uuid;
  v_version bigint;
  v_attempt integer;
begin
  if p_player_id is null or p_request_id is null then
    return jsonb_build_object('ok', false, 'error', 'Authentication and request ID are required.');
  end if;
  if p_action not in ('create','join','resume','ready','start','choose','acknowledge','cancel','rematch') then
    return jsonb_build_object('ok', false, 'error', 'Unsupported match action.');
  end if;

  insert into public.friend_match_requests(player_id, request_id, action)
  values (p_player_id, p_request_id, p_action)
  on conflict (player_id, request_id) do nothing;
  get diagnostics v_rows = row_count;

  if v_rows = 0 then
    select action, response into v_existing_action, v_existing_response
    from public.friend_match_requests
    where player_id = p_player_id and request_id = p_request_id;
    if v_existing_action <> p_action then
      return jsonb_build_object('ok', false, 'error', 'Request ID was already used for another action.');
    end if;
    return coalesce(v_existing_response, jsonb_build_object('ok', false, 'error', 'Request is still processing.'));
  end if;

  if p_action = 'create' then
    if not coalesce(p_payload->>'animeFilter' = any(array[
      'Attack on Titan','Bleach','Dragon Ball','Naruto','One Piece',
      'Solo Leveling','Hunter x Hunter','Black Clover','Demon Slayer'
    ]), false) then
      v_response := jsonb_build_object('ok', false, 'error', 'Invalid anime filter.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if exists (
      select 1 from public.friend_match_players
      where player_id = p_player_id and active
    ) then
      v_response := jsonb_build_object('ok', false, 'error', 'You already have an active friend match.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if to_regclass('public.friend_match_integrity') is not null
       and exists (
         select 1
         from public.friend_match_integrity
         where player_id = p_player_id
           and restricted_until > clock_timestamp()
       ) then
      v_response := jsonb_build_object('ok', false, 'error', 'Your account is temporarily restricted after repeated disconnect forfeits.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    select * into v_profile from public.profiles where id = p_player_id;
    if not found then
      v_response := jsonb_build_object('ok', false, 'error', 'Player profile is not ready.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;

    for v_attempt in 1..5 loop
      v_code := public.friend_match_generate_room_code();
      begin
        insert into public.friend_matches (
          room_code, host_id, host_name, host_avatar_url, anime_filter
        ) values (
          v_code, p_player_id, v_profile.username, v_profile.avatar_url,
          p_payload->>'animeFilter'
        ) returning id into v_new_match_id;
        exit;
      exception when unique_violation then
        v_new_match_id := null;
      end;
    end loop;
    if v_new_match_id is null then
      v_response := jsonb_build_object('ok', false, 'error', 'Could not allocate a unique room code. Try again.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    insert into public.friend_match_players(match_id, player_id, seat)
    values (v_new_match_id, p_player_id, 'host');
    perform public.friend_match_emit(v_new_match_id, p_player_id, 'room_created', null);
    v_response := jsonb_build_object('ok', true, 'matchId', v_new_match_id, 'roomCode', v_code, 'role', 'host');

  elsif p_action = 'join' then
    if p_room_code is null or length(trim(p_room_code)) <> 6 then
      v_response := jsonb_build_object('ok', false, 'error', 'Enter a valid six-character room code.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    select * into v_match
    from public.friend_matches
    where room_code = upper(trim(p_room_code))
    for update;
    if not found then
      v_response := jsonb_build_object('ok', false, 'error', 'Room not found.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if p_player_id = v_match.host_id then
      v_response := jsonb_build_object('ok', true, 'matchId', v_match.id, 'roomCode', v_match.room_code, 'role', 'host');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if v_match.guest_id = p_player_id then
      v_response := jsonb_build_object('ok', true, 'matchId', v_match.id, 'roomCode', v_match.room_code, 'role', 'guest');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if v_match.status <> 'waiting' or v_match.guest_id is not null then
      v_response := jsonb_build_object('ok', false, 'error', 'Room is full or the match has already started.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if exists (
      select 1 from public.friend_match_players
      where player_id = p_player_id and active
    ) then
      v_response := jsonb_build_object('ok', false, 'error', 'You already have an active friend match.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    if to_regclass('public.friend_match_integrity') is not null
       and exists (
         select 1
         from public.friend_match_integrity
         where player_id = p_player_id
           and restricted_until > clock_timestamp()
       ) then
      v_response := jsonb_build_object('ok', false, 'error', 'Your account is temporarily restricted after repeated disconnect forfeits.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    select * into v_profile from public.profiles where id = p_player_id;
    if not found then
      v_response := jsonb_build_object('ok', false, 'error', 'Player profile is not ready.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    update public.friend_matches
    set guest_id = p_player_id,
        guest_name = v_profile.username,
        guest_avatar_url = v_profile.avatar_url
    where id = v_match.id;
    insert into public.friend_match_players(match_id, player_id, seat)
    values (v_match.id, p_player_id, 'guest');
    perform public.friend_match_emit(v_match.id, p_player_id, 'player_joined', null);
    v_response := jsonb_build_object('ok', true, 'matchId', v_match.id, 'roomCode', v_match.room_code, 'role', 'guest');

  elsif p_action = 'resume' then
    select p.match_id, p.seat
      into v_new_match_id, v_role
    from public.friend_match_players p
    where p.player_id = p_player_id and p.active
    order by p.joined_at desc
    limit 1;
    if found then
      v_response := jsonb_build_object(
        'ok', true,
        'active', true,
        'matchId', v_new_match_id,
        'role', v_role
      );
    else
      v_response := jsonb_build_object('ok', true, 'active', false);
    end if;

  elsif p_action in ('ready','start','choose','acknowledge','cancel','rematch') then
    if p_match_id is null then
      v_response := jsonb_build_object('ok', false, 'error', 'Match ID is required.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    perform public.friend_match_process_state(p_match_id, p_player_id);
    select * into v_match from public.friend_matches where id = p_match_id for update;
    if not found then
      v_response := jsonb_build_object('ok', false, 'error', 'Match not found.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;
    select * into v_player
    from public.friend_match_players
    where match_id = p_match_id and player_id = p_player_id
    for update;
    if not found then
      v_response := jsonb_build_object('ok', false, 'error', 'You are not a participant in this match.');
      return public.friend_match_save_request(p_player_id, p_request_id, v_response);
    end if;

    if p_action = 'ready' then
      if v_match.status not in ('waiting','ready') then
        v_response := jsonb_build_object('ok', false, 'error', 'This match is no longer accepting ready confirmations.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      if v_player.ready then
        v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      update public.friend_match_players
      set ready = true, connected = true, last_seen_at = clock_timestamp(),
          disconnected_at = null, reconnect_deadline = null
      where match_id = p_match_id and player_id = p_player_id;
      select * into v_other
      from public.friend_match_players
      where match_id = p_match_id and player_id <> p_player_id;
      if v_match.guest_id is not null and found
         and v_other.ready and v_other.connected
         and v_other.last_seen_at >= clock_timestamp() - interval '15 seconds' then
        update public.friend_matches set status = 'ready' where id = p_match_id;
      else
        update public.friend_matches set status = 'waiting' where id = p_match_id;
      end if;
      perform public.friend_match_emit(p_match_id, p_player_id, 'player_ready', null);
      v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);

    elsif p_action = 'start' then
      if v_player.seat <> 'host' or v_match.status <> 'ready' then
        v_response := jsonb_build_object('ok', false, 'error', 'Only the host can start after both players are ready.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      if exists (
        select 1 from public.friend_match_players
        where match_id = p_match_id
          and (not ready or not connected or last_seen_at < clock_timestamp() - interval '15 seconds')
      ) or (select count(*) from public.friend_match_players where match_id = p_match_id) <> 2 then
        v_response := jsonb_build_object('ok', false, 'error', 'Both connected players must be ready.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      v_now := clock_timestamp();
      update public.friend_matches
      set status = 'starting', start_at = v_now + interval '3 seconds'
      where id = p_match_id;
      perform public.friend_match_emit(p_match_id, p_player_id, 'match_starting', null);
      v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);

    elsif p_action = 'choose' then
      if v_match.status <> 'round_active' or v_match.round_id is null
         or p_round_id is null or p_round_id <> v_match.round_id then
        v_response := jsonb_build_object('ok', false, 'error', 'This choice is for an old or inactive round.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      if p_state_version is null then
        v_response := jsonb_build_object('ok', false, 'error', 'State version is required.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      select * into v_round
      from public.friend_match_rounds
      where id = v_match.round_id and match_id = p_match_id
      for update;
      if not found or p_state_version < v_round.opened_state_version
         or p_state_version > v_match.state_version then
        v_response := jsonb_build_object('ok', false, 'error', 'This choice is stale; refresh the match state.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      v_choice := p_payload->>'choice';
      if v_choice is null or v_choice not in ('visible','hidden') then
        v_response := jsonb_build_object('ok', false, 'error', 'Invalid card choice.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      v_now := clock_timestamp();
      if v_round.deadline <= v_now then
        perform public.friend_match_resolve_round(p_match_id, v_round.id, null, true);
        v_response := jsonb_build_object('ok', false, 'error', 'The selection deadline has passed.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      if v_player.seat = 'host' then
        if v_round.host_choice is not null then
          v_response := jsonb_build_object('ok', false, 'error', 'Your choice is already locked.');
          return public.friend_match_save_request(p_player_id, p_request_id, v_response);
        end if;
        update public.friend_match_rounds
        set host_choice = v_choice, host_choice_at = v_now
        where id = v_round.id and host_choice is null and status = 'active';
      else
        if v_round.guest_choice is not null then
          v_response := jsonb_build_object('ok', false, 'error', 'Your choice is already locked.');
          return public.friend_match_save_request(p_player_id, p_request_id, v_response);
        end if;
        update public.friend_match_rounds
        set guest_choice = v_choice, guest_choice_at = v_now
        where id = v_round.id and guest_choice is null and status = 'active';
      end if;
      perform public.friend_match_emit(p_match_id, p_player_id, 'choice_submitted', v_round.id);
      select * into v_round from public.friend_match_rounds where id = v_round.id;
      if v_round.host_choice is not null and v_round.guest_choice is not null then
        perform public.friend_match_resolve_round(p_match_id, v_round.id, p_player_id, false);
      end if;
      v_response := jsonb_build_object('ok', true, 'matchId', p_match_id, 'roundId', v_round.id);

    elsif p_action = 'acknowledge' then
      if v_match.status <> 'round_result' or v_match.round_id is null
         or p_round_id is null or p_round_id <> v_match.round_id then
        v_response := jsonb_build_object('ok', false, 'error', 'There is no current round result to acknowledge.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      select * into v_round
      from public.friend_match_rounds
      where id = v_match.round_id and match_id = p_match_id
      for update;
      if (v_player.seat = 'host' and v_round.host_acknowledged)
         or (v_player.seat = 'guest' and v_round.guest_acknowledged) then
        v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      if v_player.seat = 'host' then
        update public.friend_match_rounds set host_acknowledged = true where id = v_round.id;
      else
        update public.friend_match_rounds set guest_acknowledged = true where id = v_round.id;
      end if;
      perform public.friend_match_emit(p_match_id, p_player_id, 'result_acknowledged', v_round.id);
      perform public.friend_match_process_state(p_match_id, p_player_id);
      v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);

    elsif p_action = 'cancel' then
      if v_player.seat <> 'host' or v_match.status not in ('waiting','ready') then
        v_response := jsonb_build_object('ok', false, 'error', 'Only the host may cancel a lobby before the match starts.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      update public.friend_matches
      set status = 'cancelled', finish_reason = 'host_cancelled'
      where id = p_match_id;
      update public.friend_match_players set active = false where match_id = p_match_id;
      perform public.friend_match_emit(p_match_id, p_player_id, 'room_cancelled', null);
      v_response := jsonb_build_object('ok', true, 'matchId', p_match_id);

    elsif p_action = 'rematch' then
      if v_match.status <> 'finished' then
        v_response := jsonb_build_object('ok', false, 'error', 'Rematch is available only after the match is finished.');
        return public.friend_match_save_request(p_player_id, p_request_id, v_response);
      end if;
      v_now := clock_timestamp();
      if v_player.rematch_requested_at is not null
         and v_player.rematch_requested_at < v_now - interval '2 minutes' then
        update public.friend_match_players
        set rematch_requested = false, rematch_requested_at = null
        where match_id = p_match_id and player_id = p_player_id;
        v_player.rematch_requested := false;
      end if;
      if not v_player.rematch_requested then
        update public.friend_match_players
        set rematch_requested = true, rematch_requested_at = v_now
        where match_id = p_match_id and player_id = p_player_id;
        perform public.friend_match_emit(p_match_id, p_player_id, 'rematch_requested', null);
      end if;
      select * into v_other
      from public.friend_match_players
      where match_id = p_match_id and player_id <> p_player_id
      for update;
      if v_other.rematch_requested and v_other.rematch_requested_at >= v_now - interval '2 minutes'
         and v_match.guest_id is not null
         and v_match.rematch_match_id is null then
        select username, avatar_url into v_profile.username, v_profile.avatar_url
        from public.profiles where id = v_match.host_id;
        select username, avatar_url into v_guest_profile.username, v_guest_profile.avatar_url
        from public.profiles where id = v_match.guest_id;
        for v_attempt in 1..5 loop
          v_code := public.friend_match_generate_room_code();
          begin
            insert into public.friend_matches (
              room_code, host_id, guest_id, host_name, host_avatar_url,
              guest_name, guest_avatar_url, anime_filter, status, start_at
            ) values (
              v_code, v_match.host_id, v_match.guest_id,
              coalesce(v_profile.username, v_match.host_name),
              v_profile.avatar_url,
              coalesce(v_guest_profile.username, v_match.guest_name),
              v_guest_profile.avatar_url,
              v_match.anime_filter, 'starting', v_now + interval '3 seconds'
            ) returning id into v_new_match_id;
            exit;
          exception when unique_violation then
            v_new_match_id := null;
          end;
        end loop;
        if v_new_match_id is not null then
          insert into public.friend_match_players(match_id, player_id, seat, ready, connected)
          values
            (v_new_match_id, v_match.host_id, 'host', true, true),
            (v_new_match_id, v_match.guest_id, 'guest', true, true);
          update public.friend_matches
          set rematch_match_id = v_new_match_id
          where id = p_match_id;
          perform public.friend_match_emit(p_match_id, p_player_id, 'rematch_created', null);
          perform public.friend_match_emit(v_new_match_id, p_player_id, 'match_starting', null);
        end if;
      end if;
      v_response := jsonb_build_object(
        'ok', true,
        'matchId', p_match_id,
        'rematchMatchId', (select rematch_match_id from public.friend_matches where id = p_match_id)
      );
    end if;
  end if;

  return public.friend_match_save_request(p_player_id, p_request_id, v_response);
end;
$$;

revoke all on function public.friend_match_save_request(uuid, uuid, jsonb) from public, anon, authenticated;
revoke all on function public.friend_match_emit(uuid, uuid, text, uuid) from public, anon, authenticated;
revoke all on function public.friend_match_open_round(uuid) from public, anon, authenticated;
revoke all on function public.friend_match_resolve_round(uuid, uuid, uuid, boolean) from public, anon, authenticated;
revoke all on function public.friend_match_finalize(uuid, uuid, text) from public, anon, authenticated;
revoke all on function public.friend_match_process_state(uuid, uuid) from public, anon, authenticated;
revoke all on function public.friend_match_state(uuid, uuid) from public, anon, authenticated;
revoke all on function public.friend_match_generate_room_code() from public, anon, authenticated;
revoke all on function public.friend_match_command(uuid, uuid, text, uuid, text, uuid, bigint, jsonb) from public, anon, authenticated;

grant execute on function public.friend_match_command(uuid, uuid, text, uuid, text, uuid, bigint, jsonb) to service_role;
grant execute on function public.friend_match_state(uuid, uuid) to service_role;



-- Generated from src/data/characters.ts; keep this server catalog synchronized with unified power ratings.
insert into public.friend_match_card_catalog (card_id, anime, power) values
  ('aot-annie', 'Attack on Titan', 136),
  ('aot-armin', 'Attack on Titan', 132),
  ('aot-eren', 'Attack on Titan', 153),
  ('aot-floch', 'Attack on Titan', 60),
  ('aot-gluttonous', 'Attack on Titan', 26),
  ('aot-grisha', 'Attack on Titan', 116),
  ('aot-hange', 'Attack on Titan', 107),
  ('aot-kenny', 'Attack on Titan', 126),
  ('aot-mikasa', 'Attack on Titan', 141),
  ('aot-pieck', 'Attack on Titan', 122),
  ('aot-zeke', 'Attack on Titan', 131),
  ('aot-levi', 'Attack on Titan', 152),
  ('aot-erwin', 'Attack on Titan', 123),
  ('aot-reiner', 'Attack on Titan', 115),
  ('aot-jean', 'Attack on Titan', 89),
  ('bleach-askin', 'Bleach', 153),
  ('bleach-bambietta', 'Bleach', 125),
  ('bleach-gerard', 'Bleach', 159),
  ('bleach-gremmy', 'Bleach', 153),
  ('bleach-toshiro', 'Bleach', 150),
  ('bleach-ichibe', 'Bleach', 178),
  ('bleach-jugram', 'Bleach', 167),
  ('bleach-kenpachi', 'Bleach', 160),
  ('bleach-kyoraku', 'Bleach', 163),
  ('bleach-lille', 'Bleach', 156),
  ('bleach-nemu', 'Bleach', 117),
  ('bleach-oetsu', 'Bleach', 165),
  ('bleach-pernida', 'Bleach', 147),
  ('bleach-unohana', 'Bleach', 165),
  ('bleach-senjumaru', 'Bleach', 164),
  ('bleach-soifon', 'Bleach', 133),
  ('bleach-harribel', 'Bleach', 138),
  ('bleach-uryu', 'Bleach', 156),
  ('bleach-chad', 'Bleach', 98),
  ('bleach-yhwach', 'Bleach', 188),
  ('bleach-yoruichi', 'Bleach', 152),
  ('bleach-aizen', 'Bleach', 189),
  ('bleach-ichigo', 'Bleach', 175),
  ('bleach-byakuya', 'Bleach', 155),
  ('bleach-grimmjow', 'Bleach', 133),
  ('bleach-starrk', 'Bleach', 152),
  ('bleach-hisagi', 'Bleach', 111),
  ('bleach-urahara', 'Bleach', 161),
  ('bleach-rukia', 'Bleach', 135),
  ('bleach-yamamoto', 'Bleach', 176),
  ('bleach-gin', 'Bleach', 150),
  ('db-android17', 'Dragon Ball', 156),
  ('db-android18', 'Dragon Ball', 138),
  ('db-babidi', 'Dragon Ball', 60),
  ('db-bardock', 'Dragon Ball', 122),
  ('db-broly', 'Dragon Ball', 160),
  ('db-bulma', 'Dragon Ball', 10),
  ('db-piccolo', 'Dragon Ball', 161),
  ('db-trunks', 'Dragon Ball', 153),
  ('db-jiren', 'Dragon Ball', 176),
  ('db-grandpriest', 'Dragon Ball', 196),
  ('db-zamasu', 'Dragon Ball', 157),
  ('db-zeno', 'Dragon Ball', 174),
  ('db-cell', 'Dragon Ball', 158),
  ('db-gas', 'Dragon Ball', 164),
  ('db-granolah', 'Dragon Ball', 168),
  ('db-gotenks', 'Dragon Ball', 130),
  ('db-gogeta', 'Dragon Ball', 186),
  ('db-gokublack', 'Dragon Ball', 163),
  ('db-goku', 'Dragon Ball', 178),
  ('db-gohan', 'Dragon Ball', 174),
  ('db-frieza', 'Dragon Ball', 176),
  ('db-vegeta', 'Dragon Ball', 181),
  ('db-kingkai', 'Dragon Ball', 71),
  ('db-kidbuu', 'Dragon Ball', 139),
  ('db-kefla', 'Dragon Ball', 150),
  ('db-popo', 'Dragon Ball', 65),
  ('db-moro', 'Dragon Ball', 173),
  ('db-merus', 'Dragon Ball', 163),
  ('db-hit', 'Dragon Ball', 166),
  ('db-whis', 'Dragon Ball', 190),
  ('db-yajirobe', 'Dragon Ball', 28),
  ('naruto-asuma', 'Naruto', 107),
  ('naruto-obito', 'Naruto', 165),
  ('naruto-orochimaru', 'Naruto', 154),
  ('naruto-itachi', 'Naruto', 163),
  ('naruto-ino', 'Naruto', 78),
  ('naruto-pain', 'Naruto', 165),
  ('naruto-bee', 'Naruto', 151),
  ('naruto-tsunade', 'Naruto', 150),
  ('naruto-tenten', 'Naruto', 80),
  ('naruto-tobirama', 'Naruto', 165),
  ('naruto-jiraiya', 'Naruto', 157),
  ('naruto-danzo', 'Naruto', 131),
  ('naruto-rocklee', 'Naruto', 118),
  ('naruto-rin', 'Naruto', 64),
  ('naruto-zabuza', 'Naruto', 120),
  ('naruto-zetsu', 'Naruto', 95),
  ('naruto-sasuke', 'Naruto', 177),
  ('naruto-sasori', 'Naruto', 131),
  ('naruto-sakura', 'Naruto', 136),
  ('naruto-sai', 'Naruto', 99),
  ('naruto-shikamaru', 'Naruto', 115),
  ('naruto-gaara', 'Naruto', 150),
  ('naruto-kabuto', 'Naruto', 148),
  ('naruto-kaguya', 'Naruto', 175),
  ('naruto-kakashi', 'Naruto', 155),
  ('naruto-konan', 'Naruto', 132),
  ('naruto-madara', 'Naruto', 183),
  ('naruto-guy', 'Naruto', 146),
  ('naruto-minato', 'Naruto', 167),
  ('naruto-naruto', 'Naruto', 176),
  ('naruto-neji', 'Naruto', 126),
  ('naruto-hashirama', 'Naruto', 173),
  ('naruto-kisame', 'Naruto', 146),
  ('naruto-hidan', 'Naruto', 112),
  ('naruto-hinata', 'Naruto', 109),
  ('naruto-yamato', 'Naruto', 116),
  ('op-bigmom', 'One Piece', 158),
  ('op-jinbe', 'One Piece', 141),
  ('op-oden', 'One Piece', 155),
  ('op-kuzan', 'One Piece', 162),
  ('op-ace', 'One Piece', 141),
  ('op-akainu', 'One Piece', 164),
  ('op-kid', 'One Piece', 141),
  ('op-usopp', 'One Piece', 64),
  ('op-imu', 'One Piece', 184),
  ('op-buggy', 'One Piece', 56),
  ('op-blackbeard', 'One Piece', 166),
  ('op-dragon', 'One Piece', 173),
  ('op-doflamingo', 'One Piece', 151),
  ('op-rayleigh', 'One Piece', 166),
  ('op-lucci', 'One Piece', 139),
  ('op-robin', 'One Piece', 121),
  ('op-roger', 'One Piece', 181),
  ('op-zoro', 'One Piece', 161),
  ('op-sabo', 'One Piece', 155),
  ('op-sanji', 'One Piece', 157),
  ('op-shanks', 'One Piece', 181),
  ('op-chopper', 'One Piece', 92),
  ('op-garp', 'One Piece', 170),
  ('op-katakuri', 'One Piece', 162),
  ('op-kaido', 'One Piece', 173),
  ('op-crocodile', 'One Piece', 136),
  ('op-koby', 'One Piece', 117),
  ('op-kizaru', 'One Piece', 166),
  ('op-law', 'One Piece', 161),
  ('op-luffy', 'One Piece', 169),
  ('op-loki', 'One Piece', 159),
  ('op-marco', 'One Piece', 156),
  ('op-mihawk', 'One Piece', 172),
  ('op-nami', 'One Piece', 74),
  ('op-hancock', 'One Piece', 144),
  ('op-whitebeard', 'One Piece', 177),
  ('op-yamato', 'One Piece', 150),
  ('sl-akari-shimizu', 'Solo Leveling', 123),
  ('sl-antares', 'Solo Leveling', 99),
  ('sl-ashborn', 'Solo Leveling', 104),
  ('sl-baek', 'Solo Leveling', 146),
  ('sl-baran', 'Solo Leveling', 123),
  ('sl-bellion', 'Solo Leveling', 139),
  ('sl-beru', 'Solo Leveling', 152),
  ('sl-cha-hae-in', 'Solo Leveling', 132),
  ('sl-choi-jong-in', 'Solo Leveling', 132),
  ('sl-christopher-reed', 'Solo Leveling', 122),
  ('sl-go-gunhee-obra', 'Solo Leveling', 159),
  ('sl-goto-ryuji', 'Solo Leveling', 112),
  ('sl-hwang-dong-soo', 'Solo Leveling', 135),
  ('sl-igris', 'Solo Leveling', 148),
  ('sl-kaisel', 'Solo Leveling', 104),
  ('sl-kamish', 'Solo Leveling', 121),
  ('sl-kei', 'Solo Leveling', 125),
  ('sl-kenzo-tanaka', 'Solo Leveling', 135),
  ('sl-legia', 'Solo Leveling', 138),
  ('sl-liu-zhigang', 'Solo Leveling', 129),
  ('sl-ma-dong-wook', 'Solo Leveling', 119),
  ('sl-mari-ishida', 'Solo Leveling', 104),
  ('sl-min-byung-gyu', 'Solo Leveling', 114),
  ('sl-querehsha', 'Solo Leveling', 110),
  ('sl-rakan', 'Solo Leveling', 133),
  ('sl-siddharth-bachchan', 'Solo Leveling', 121),
  ('sl-sung-il-hwan', 'Solo Leveling', 135),
  ('sl-sung-jin-woo', 'Solo Leveling', 140),
  ('sl-tank', 'Solo Leveling', 97),
  ('sl-tarnak', 'Solo Leveling', 141),
  ('sl-thomas-andre', 'Solo Leveling', 151),
  ('sl-tusk', 'Solo Leveling', 107),
  ('sl-yogumunt', 'Solo Leveling', 108),
  ('sl-yoo-jin-ho', 'Solo Leveling', 100),
  ('hxh-alluka', 'Hunter x Hunter', 114),
  ('hxh-biscuit', 'Hunter x Hunter', 119),
  ('hxh-chrollo', 'Hunter x Hunter', 135),
  ('hxh-feitan-portor', 'Hunter x Hunter', 109),
  ('hxh-ging-freecss', 'Hunter x Hunter', 123),
  ('hxh-gon', 'Hunter x Hunter', 121),
  ('hxh-hisoka', 'Hunter x Hunter', 131),
  ('hxh-iiiumi', 'Hunter x Hunter', 119),
  ('hxh-isaac-netero', 'Hunter x Hunter', 131),
  ('hxh-killua-zoldyck', 'Hunter x Hunter', 97),
  ('hxh-kite', 'Hunter x Hunter', 120),
  ('hxh-kurta-kurapika', 'Hunter x Hunter', 124),
  ('hxh-leorio', 'Hunter x Hunter', 101),
  ('hxh-menthuthuyoupi', 'Hunter x Hunter', 104),
  ('hxh-meruem', 'Hunter x Hunter', 126),
  ('hxh-morena', 'Hunter x Hunter', 141),
  ('hxh-pakunoda', 'Hunter x Hunter', 124),
  ('hxh-pitou', 'Hunter x Hunter', 106),
  ('hxh-prince-tserriednich', 'Hunter x Hunter', 116),
  ('hxh-shaiapouf', 'Hunter x Hunter', 140),
  ('hxh-shizuku', 'Hunter x Hunter', 137),
  ('hxh-silva-zoldyck', 'Hunter x Hunter', 95),
  ('hxh-zeno', 'Hunter x Hunter', 146),
  ('bc-asta', 'Black Clover', 125),
  ('bc-charlotte-roselei', 'Black Clover', 101),
  ('bc-charmy', 'Black Clover', 114),
  ('bc-conrad-leto', 'Black Clover', 124),
  ('bc-dorothy-unsworth', 'Black Clover', 128),
  ('bc-finral-roulacase', 'Black Clover', 117),
  ('bc-fuegoleon-vermillion', 'Black Clover', 114),
  ('bc-gauche-adlai', 'Black Clover', 113),
  ('bc-jack', 'Black Clover', 126),
  ('bc-jester-garandros', 'Black Clover', 141),
  ('bc-julius-novachrono', 'Black Clover', 129),
  ('bc-klauss-lunettes', 'Black Clover', 127),
  ('bc-langris-vaude', 'Black Clover', 125),
  ('bc-liebe', 'Black Clover', 131),
  ('bc-lucius-zogratis', 'Black Clover', 127),
  ('bc-luck', 'Black Clover', 133),
  ('bc-mars', 'Black Clover', 93),
  ('bc-megicula', 'Black Clover', 137),
  ('bc-mereoleona-vermillion', 'Black Clover', 100),
  ('bc-mimosa', 'Black Clover', 135),
  ('bc-nacht-faust', 'Black Clover', 153),
  ('bc-noelle-silva', 'Black Clover', 120),
  ('bc-nozel', 'Black Clover', 135),
  ('bc-rill-boismortier', 'Black Clover', 129),
  ('bc-vanica', 'Black Clover', 127),
  ('bc-william-vangeance', 'Black Clover', 108),
  ('bc-yami', 'Black Clover', 125),
  ('bc-character', 'Black Clover', 111),
  ('bc-zenon', 'Black Clover', 131),
  ('bc-zora', 'Black Clover', 125),
  ('ds-akaza', 'Demon Slayer', 125),
  ('ds-daki', 'Demon Slayer', 106),
  ('ds-doumaa', 'Demon Slayer', 102),
  ('ds-gyomie', 'Demon Slayer', 127),
  ('ds-gyutaro', 'Demon Slayer', 73),
  ('ds-hantengu', 'Demon Slayer', 120),
  ('ds-inosuke', 'Demon Slayer', 127),
  ('ds-kokoshibu', 'Demon Slayer', 125),
  ('ds-mitsuri', 'Demon Slayer', 118),
  ('ds-nezuko', 'Demon Slayer', 145),
  ('ds-obanai', 'Demon Slayer', 117),
  ('ds-rengoku', 'Demon Slayer', 139),
  ('ds-sanemi', 'Demon Slayer', 132),
  ('ds-shinobu', 'Demon Slayer', 121),
  ('ds-tanjiro', 'Demon Slayer', 130),
  ('ds-tokito', 'Demon Slayer', 104),
  ('ds-tomioka', 'Demon Slayer', 122),
  ('ds-uzui-tengen', 'Demon Slayer', 110),
  ('ds-yoriichi', 'Demon Slayer', 98),
  ('ds-zenitsu', 'Demon Slayer', 132)
on conflict (card_id) do update set anime = excluded.anime, power = excluded.power;

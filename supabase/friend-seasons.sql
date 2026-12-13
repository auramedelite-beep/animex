              -- Server-authoritative 30-day seasonal ratings and rewards for Friend vs Friend.
              -- Apply after friend-multiplayer.sql.

              create table if not exists public.friend_match_seasons (
                id uuid primary key default gen_random_uuid(),
                season_number integer not null unique check (season_number > 0),
                starts_at timestamptz not null,
                ends_at timestamptz not null,
                status text not null check (status in ('active','completed')),
                created_at timestamptz not null default clock_timestamp(),
                check (ends_at > starts_at)
              );

              create unique index if not exists friend_match_one_active_season
                on public.friend_match_seasons(status) where status = 'active';

              create table if not exists public.friend_match_season_ratings (
                season_id uuid not null references public.friend_match_seasons(id) on delete cascade,
                player_id uuid not null references auth.users(id) on delete cascade,
                rating integer not null default 1000 check (rating >= 0),
                wins integer not null default 0,
                losses integer not null default 0,
                draws integer not null default 0,
                games_played integer not null default 0,
                updated_at timestamptz not null default clock_timestamp(),
                primary key (season_id, player_id)
              );

              create table if not exists public.friend_match_season_rewards (
                season_id uuid not null references public.friend_match_seasons(id) on delete cascade,
                player_id uuid not null references auth.users(id) on delete cascade,
                final_rating integer not null,
                tier text not null,
                coins_awarded integer not null,
                title text not null,
                awarded_at timestamptz not null default clock_timestamp(),
                primary key (season_id, player_id)
              );

              alter table public.friend_match_seasons enable row level security;
              alter table public.friend_match_season_ratings enable row level security;
              alter table public.friend_match_season_rewards enable row level security;

              revoke all on public.friend_match_seasons from anon, authenticated;
              revoke all on public.friend_match_season_ratings from anon, authenticated;
              revoke all on public.friend_match_season_rewards from anon, authenticated;

              insert into public.friend_match_seasons (season_number, starts_at, ends_at, status)
              values (1, clock_timestamp(), clock_timestamp() + interval '30 days', 'active')
              on conflict do nothing;

              create or replace function public.friend_match_season_tier(p_rating integer)
              returns text
              language sql
              immutable
              set search_path = public, pg_temp
              as $$
                select case
                  when p_rating >= 2200 then 'master'
                  when p_rating >= 1900 then 'diamond'
                  when p_rating >= 1600 then 'platinum'
                  when p_rating >= 1300 then 'gold'
                  when p_rating >= 1000 then 'silver'
                  else 'bronze'
                end;
              $$;

              create or replace function public.friend_match_season_rollover()
              returns uuid
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_season public.friend_match_seasons%rowtype;
                v_player record;
                v_coins integer;
                v_tier text;
                v_rows integer;
                v_next_number integer;
                v_now timestamptz := clock_timestamp();
              begin
                perform pg_advisory_xact_lock(751940128223::bigint);

                select * into v_season
                from public.friend_match_seasons
                where status = 'active'
                for update;

                if not found then
                  select coalesce(max(season_number), 0) + 1
                    into v_next_number
                  from public.friend_match_seasons;
                  insert into public.friend_match_seasons (season_number, starts_at, ends_at, status)
                  values (v_next_number, v_now, v_now + interval '30 days', 'active')
                  returning * into v_season;
                end if;

                while v_now >= v_season.ends_at loop
                  update public.friend_match_seasons
                  set status = 'completed'
                  where id = v_season.id;

                  for v_player in
                    select player_id, rating
                    from public.friend_match_season_ratings
                    where season_id = v_season.id
                      and games_played > 0
                  loop
                    v_tier := public.friend_match_season_tier(v_player.rating);
                    v_coins := case v_tier
                      when 'master' then 1200
                      when 'diamond' then 800
                      when 'platinum' then 500
                      when 'gold' then 250
                      when 'silver' then 100
                      else 50
                    end;

                    insert into public.friend_match_season_rewards (
                      season_id, player_id, final_rating, tier, coins_awarded, title
                    ) values (
                      v_season.id, v_player.player_id, v_player.rating, v_tier, v_coins,
                      initcap(v_tier) || ' Challenger'
                    )
                    on conflict (season_id, player_id) do nothing;
                    get diagnostics v_rows = row_count;

                    if v_rows > 0 then
                      update public.profiles
                      set coins = coins + v_coins,
                          updated_at = clock_timestamp()
                      where id = v_player.player_id;
                    end if;
                  end loop;

                  insert into public.friend_match_seasons (season_number, starts_at, ends_at, status)
                  values (
                    v_season.season_number + 1,
                    v_season.ends_at,
                    v_season.ends_at + interval '30 days',
                    'active'
                  )
                  returning * into v_season;
                end loop;

                return v_season.id;
              end;
              $$;

              create or replace function public.friend_match_season_ensure_player(
                p_season_id uuid,
                p_player_id uuid
              )
              returns void
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_previous_rating integer;
                v_rating integer := 1000;
              begin
                select r.rating into v_previous_rating
                from public.friend_match_season_ratings r
                join public.friend_match_seasons s on s.id = r.season_id
                where s.status = 'completed' and r.player_id = p_player_id
                order by s.season_number desc
                limit 1;

                if found then
                  v_rating := greatest(0, 1000 + ((v_previous_rating - 1000) / 2));
                end if;

                insert into public.friend_match_season_ratings (season_id, player_id, rating)
                values (p_season_id, p_player_id, v_rating)
                on conflict (season_id, player_id) do nothing;
              end;
              $$;

              create or replace function public.friend_match_season_record_result()
              returns trigger
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_season_id uuid;
                v_winner_id uuid;
              begin
                v_season_id := public.friend_match_season_rollover();
                perform public.friend_match_season_ensure_player(v_season_id, new.player_id);

                select winner_id into v_winner_id
                from public.friend_matches
                where id = new.match_id;

                update public.friend_match_season_ratings
                set rating = greatest(0, rating + new.rank_delta),
                    wins = wins + case when v_winner_id = new.player_id then 1 else 0 end,
                    losses = losses + case when v_winner_id is not null and v_winner_id <> new.player_id then 1 else 0 end,
                    draws = draws + case when v_winner_id is null then 1 else 0 end,
                    games_played = games_played + 1,
                    updated_at = clock_timestamp()
                where season_id = v_season_id and player_id = new.player_id;

                return new;
              end;
              $$;

              drop trigger if exists friend_match_season_result on public.friend_match_rewards;
              create trigger friend_match_season_result
                after insert on public.friend_match_rewards
                for each row execute function public.friend_match_season_record_result();

              create or replace function public.friend_match_season_state(p_player_id uuid)
              returns jsonb
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_season public.friend_match_seasons%rowtype;
                v_rating public.friend_match_season_ratings%rowtype;
                v_rank integer;
                v_leaderboard jsonb;
                v_latest_reward jsonb;
                v_now timestamptz := clock_timestamp();
              begin
                if p_player_id is null then
                  raise exception 'Authenticated player ID is required';
                end if;

                v_season.id := public.friend_match_season_rollover();
                select * into v_season
                from public.friend_match_seasons
                where id = v_season.id;

                perform public.friend_match_season_ensure_player(v_season.id, p_player_id);
                select * into v_rating
                from public.friend_match_season_ratings
                where season_id = v_season.id and player_id = p_player_id;

                if v_rating.games_played > 0 then
                  select count(*) + 1 into v_rank
                  from public.friend_match_season_ratings r
                  where r.season_id = v_season.id
                    and r.games_played > 0
                    and (
                      r.rating > v_rating.rating
                      or (r.rating = v_rating.rating and r.wins > v_rating.wins)
                      or (r.rating = v_rating.rating and r.wins = v_rating.wins and r.player_id < p_player_id)
                    );
                end if;

                select coalesce(jsonb_agg(
                  jsonb_build_object(
                    'rank', ranked.rank,
                    'playerId', ranked.player_id,
                    'username', ranked.username,
                    'rating', ranked.rating,
                    'tier', public.friend_match_season_tier(ranked.rating),
                    'wins', ranked.wins
                  ) order by ranked.rank
                ), '[]'::jsonb)
                into v_leaderboard
                from (
                  select row_number() over (order by r.rating desc, r.wins desc, r.player_id) as rank,
                        r.player_id, p.username, r.rating, r.wins
                  from public.friend_match_season_ratings r
                  join public.profiles p on p.id = r.player_id
                  where r.season_id = v_season.id and r.games_played > 0
                  order by r.rating desc, r.wins desc, r.player_id
                  limit 10
                ) ranked;

                select jsonb_build_object(
                  'seasonNumber', s.season_number,
                  'tier', r.tier,
                  'coinsAwarded', r.coins_awarded,
                  'title', r.title
                ) into v_latest_reward
                from public.friend_match_season_rewards r
                join public.friend_match_seasons s on s.id = r.season_id
                where r.player_id = p_player_id
                order by s.season_number desc
                limit 1;

                return jsonb_build_object(
                  'seasonNumber', v_season.season_number,
                  'startsAt', v_season.starts_at,
                  'endsAt', v_season.ends_at,
                  'serverNow', v_now,
                  'rating', v_rating.rating,
                  'tier', public.friend_match_season_tier(v_rating.rating),
                  'rank', v_rank,
                  'wins', v_rating.wins,
                  'losses', v_rating.losses,
                  'draws', v_rating.draws,
                  'gamesPlayed', v_rating.games_played,
                  'leaderboard', v_leaderboard,
                  'latestReward', v_latest_reward
                );
              end;
              $$;

              revoke all on function public.friend_match_season_tier(integer) from public, anon, authenticated;
              revoke all on function public.friend_match_season_rollover() from public, anon, authenticated;
              revoke all on function public.friend_match_season_ensure_player(uuid, uuid) from public, anon, authenticated;
              revoke all on function public.friend_match_season_record_result() from public, anon, authenticated;
              revoke all on function public.friend_match_season_state(uuid) from public, anon, authenticated;
              grant execute on function public.friend_match_season_state(uuid) to service_role;

              create table if not exists public.friend_match_reports (
                id uuid primary key default gen_random_uuid(),
                match_id uuid not null references public.friend_matches(id) on delete cascade,
                reporter_id uuid not null references auth.users(id) on delete cascade,
                reported_player_id uuid references auth.users(id) on delete set null,
                reason text not null check (
                  reason in ('cheating','match_collusion','invalid_result','abusive_behavior')
                ),
                status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
                admin_note text,
                created_at timestamptz not null default clock_timestamp(),
                resolved_at timestamptz,
                unique (match_id, reporter_id)
              );

              create table if not exists public.friend_match_integrity (
                player_id uuid primary key references auth.users(id) on delete cascade,
                report_count integer not null default 0,
                confirmed_violation_count integer not null default 0,
                suspicious_score integer not null default 0,
                disconnect_count integer not null default 0,
                restricted_until timestamptz,
                updated_at timestamptz not null default clock_timestamp()
              );

              alter table public.friend_match_reports enable row level security;
              alter table public.friend_match_integrity enable row level security;
              revoke all on public.friend_match_reports from anon, authenticated;
              revoke all on public.friend_match_integrity from anon, authenticated;

              create or replace function public.friend_match_submit_report(
                p_player_id uuid,
                p_match_id uuid,
                p_reason text
              )
              returns jsonb
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_match public.friend_matches%rowtype;
                v_reported_id uuid;
              begin
                if p_reason not in ('cheating','match_collusion','invalid_result','abusive_behavior') then
                  return jsonb_build_object('ok', false, 'error', 'Invalid report reason.');
                end if;

                select * into v_match
                from public.friend_matches
                where id = p_match_id;
                if not found
                  or (v_match.host_id <> p_player_id and v_match.guest_id is distinct from p_player_id) then
                  return jsonb_build_object('ok', false, 'error', 'You are not a participant in this match.');
                end if;

                v_reported_id := case
                  when v_match.host_id = p_player_id then v_match.guest_id
                  else v_match.host_id
                end;

                if exists (
                  select 1
                  from public.friend_match_reports
                  where match_id = p_match_id and reporter_id = p_player_id
                ) then
                  return jsonb_build_object('ok', false, 'error', 'This match has already been reported by you.');
                end if;

                insert into public.friend_match_reports (
                  match_id, reporter_id, reported_player_id, reason
                ) values (
                  p_match_id, p_player_id, v_reported_id, p_reason
                )
                on conflict (match_id, reporter_id) do nothing;

                insert into public.friend_match_integrity (player_id, report_count)
                values (p_player_id, 1)
                on conflict (player_id) do update
                set report_count = public.friend_match_integrity.report_count + 1,
                    suspicious_score = least(100, public.friend_match_integrity.suspicious_score + 1),
                    updated_at = clock_timestamp();

                if v_reported_id is not null then
                  insert into public.friend_match_integrity (player_id, suspicious_score)
                  values (v_reported_id, 2)
                  on conflict (player_id) do update
                  set suspicious_score = least(100, public.friend_match_integrity.suspicious_score + 2),
                      updated_at = clock_timestamp();
                end if;

                return jsonb_build_object(
                  'ok', true,
                  'message', 'The match was submitted for review. No result or rank has been changed.'
                );
              end;
              $$;

              create table if not exists public.friend_match_cosmetics (
                id text primary key,
                category text not null check (category in ('frame','card_color','reveal_effect','title')),
                name text not null,
                name_ar text not null,
                price integer not null check (price >= 0),
                season_only boolean not null default false,
                sort_order integer not null default 0
              );

              create table if not exists public.friend_match_player_cosmetics (
                player_id uuid not null references auth.users(id) on delete cascade,
                cosmetic_id text not null references public.friend_match_cosmetics(id) on delete cascade,
                owned_at timestamptz not null default clock_timestamp(),
                primary key (player_id, cosmetic_id)
              );

              create table if not exists public.friend_match_equipped_cosmetics (
                player_id uuid primary key references auth.users(id) on delete cascade,
                frame text references public.friend_match_cosmetics(id) on delete set null,
                card_color text references public.friend_match_cosmetics(id) on delete set null,
                reveal_effect text references public.friend_match_cosmetics(id) on delete set null,
                title text references public.friend_match_cosmetics(id) on delete set null,
                updated_at timestamptz not null default clock_timestamp()
              );

              alter table public.friend_match_cosmetics enable row level security;
              alter table public.friend_match_player_cosmetics enable row level security;
              alter table public.friend_match_equipped_cosmetics enable row level security;
              revoke all on public.friend_match_cosmetics from anon, authenticated;
              revoke all on public.friend_match_player_cosmetics from anon, authenticated;
              revoke all on public.friend_match_equipped_cosmetics from anon, authenticated;

              insert into public.friend_match_cosmetics (id, category, name, name_ar, price, season_only, sort_order) values
                ('frame-cyan', 'frame', 'Cyan Duel Frame', 'إطار مبارزة سماوي', 100, false, 10),
                ('frame-purple', 'frame', 'Purple Duel Frame', 'إطار مبارزة بنفسجي', 180, false, 20),
                ('card-color-fire', 'card_color', 'Crimson Card', 'بطاقة قرمزية', 150, false, 30),
                ('card-color-void', 'card_color', 'Void Card', 'بطاقة الفراغ', 220, false, 40),
                ('reveal-spark', 'reveal_effect', 'Spark Reveal', 'كشف شراري', 120, false, 50),
                ('reveal-ice', 'reveal_effect', 'Ice Reveal', 'كشف جليدي', 180, false, 60),
                ('title-silver', 'title', 'Silver Challenger', 'المتحدي الفضي', 0, true, 70),
                ('title-gold', 'title', 'Gold Challenger', 'المتحدي الذهبي', 0, true, 80),
                ('title-platinum', 'title', 'Platinum Challenger', 'المتحدي البلاتيني', 0, true, 90),
                ('title-diamond', 'title', 'Diamond Challenger', 'المتحدي الماسي', 0, true, 100),
                ('title-master', 'title', 'Master Champion', 'بطل الماستر', 0, true, 110)
              on conflict (id) do nothing;

              create or replace function public.friend_match_cosmetic_state(p_player_id uuid)
              returns jsonb
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_coins integer;
                v_equipped record;
                v_items jsonb;
              begin
                if p_player_id is null then
                  raise exception 'Authenticated player ID is required';
                end if;

                select coins into v_coins
                from public.profiles
                where id = p_player_id;
                if not found then
                  v_coins := 0;
                end if;

                select * into v_equipped
                from public.friend_match_equipped_cosmetics
                where player_id = p_player_id;

                select coalesce(jsonb_agg(
                  jsonb_build_object(
                    'id', c.id,
                    'category', c.category,
                    'name', c.name,
                    'nameAr', c.name_ar,
                    'price', c.price,
                    'owned', exists (
                      select 1 from public.friend_match_player_cosmetics owned
                      where owned.player_id = p_player_id and owned.cosmetic_id = c.id
                    ) or (
                      c.category = 'title' and exists (
                        select 1
                        from public.friend_match_season_rewards r
                        where r.player_id = p_player_id
                          and r.tier = case c.id
                            when 'title-silver' then 'silver'
                            when 'title-gold' then 'gold'
                            when 'title-platinum' then 'platinum'
                            when 'title-diamond' then 'diamond'
                            when 'title-master' then 'master'
                            else 'none'
                          end
                      )
                    ),
                    'equipped',
                      (v_equipped.frame = c.id
                      or v_equipped.card_color = c.id
                      or v_equipped.reveal_effect = c.id
                      or v_equipped.title = c.id),
                    'seasonOnly', c.season_only
                  ) order by c.sort_order
                ), '[]'::jsonb)
                into v_items
                from public.friend_match_cosmetics c;

                return jsonb_build_object(
                  'coins', coalesce(v_coins, 0),
                  'items', v_items,
                  'equipped', jsonb_build_object(
                    'frame', v_equipped.frame,
                    'card_color', v_equipped.card_color,
                    'reveal_effect', v_equipped.reveal_effect,
                    'title', v_equipped.title
                  )
                );
              end;
              $$;

              create or replace function public.friend_match_cosmetic_purchase(
                p_player_id uuid,
                p_cosmetic_id text
              )
              returns jsonb
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_cosmetic public.friend_match_cosmetics%rowtype;
                v_coins integer;
              begin
                select * into v_cosmetic
                from public.friend_match_cosmetics
                where id = p_cosmetic_id
                for update;
                if not found then
                  return jsonb_build_object('ok', false, 'error', 'Cosmetic not found.');
                end if;
                if v_cosmetic.season_only then
                  return jsonb_build_object('ok', false, 'error', 'Season titles must be earned, not purchased.');
                end if;
                if exists (
                  select 1 from public.friend_match_player_cosmetics
                  where player_id = p_player_id and cosmetic_id = p_cosmetic_id
                ) then
                  return jsonb_build_object(
                    'ok', true,
                    'cosmetics', public.friend_match_cosmetic_state(p_player_id)
                  );
                end if;

                select coins into v_coins
                from public.profiles
                where id = p_player_id
                for update;
                if not found or coalesce(v_coins, 0) < v_cosmetic.price then
                  return jsonb_build_object('ok', false, 'error', 'Not enough coins.');
                end if;

                update public.profiles
                set coins = coins - v_cosmetic.price,
                    updated_at = clock_timestamp()
                where id = p_player_id;

                insert into public.friend_match_player_cosmetics (player_id, cosmetic_id)
                values (p_player_id, p_cosmetic_id);

                return jsonb_build_object(
                  'ok', true,
                  'cosmetics', public.friend_match_cosmetic_state(p_player_id)
                );
              end;
              $$;

              create or replace function public.friend_match_cosmetic_equip(
                p_player_id uuid,
                p_cosmetic_id text
              )
              returns jsonb
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_cosmetic public.friend_match_cosmetics%rowtype;
              begin
                select * into v_cosmetic
                from public.friend_match_cosmetics
                where id = p_cosmetic_id;
                if not found then
                  return jsonb_build_object('ok', false, 'error', 'Cosmetic not found.');
                end if;
                if not exists (
                  select 1 from public.friend_match_player_cosmetics
                  where player_id = p_player_id and cosmetic_id = p_cosmetic_id
                ) then
                  -- Seasonal titles are granted through season rewards in this table.
                  if v_cosmetic.category <> 'title' or not exists (
                    select 1
                    from public.friend_match_season_rewards r
                    where r.player_id = p_player_id
                      and r.tier = case p_cosmetic_id
                        when 'title-silver' then 'silver'
                        when 'title-gold' then 'gold'
                        when 'title-platinum' then 'platinum'
                        when 'title-diamond' then 'diamond'
                        when 'title-master' then 'master'
                        else 'none'
                      end
                  ) then
                    return jsonb_build_object('ok', false, 'error', 'Cosmetic is not owned.');
                  end if;
                end if;

                insert into public.friend_match_equipped_cosmetics (player_id)
                values (p_player_id)
                on conflict (player_id) do nothing;

                update public.friend_match_equipped_cosmetics
                set frame = case when v_cosmetic.category = 'frame' then p_cosmetic_id else frame end,
                    card_color = case when v_cosmetic.category = 'card_color' then p_cosmetic_id else card_color end,
                    reveal_effect = case when v_cosmetic.category = 'reveal_effect' then p_cosmetic_id else reveal_effect end,
                    title = case when v_cosmetic.category = 'title' then p_cosmetic_id else title end,
                    updated_at = clock_timestamp()
                where player_id = p_player_id;

                return jsonb_build_object(
                  'ok', true,
                  'cosmetics', public.friend_match_cosmetic_state(p_player_id)
                );
              end;
              $$;

              revoke all on function public.friend_match_submit_report(uuid, uuid, text) from public, anon, authenticated;
              revoke all on function public.friend_match_cosmetic_state(uuid) from public, anon, authenticated;
              revoke all on function public.friend_match_cosmetic_purchase(uuid, text) from public, anon, authenticated;
              revoke all on function public.friend_match_cosmetic_equip(uuid, text) from public, anon, authenticated;
              grant execute on function public.friend_match_submit_report(uuid, uuid, text) to service_role;
              grant execute on function public.friend_match_cosmetic_state(uuid) to service_role;
              grant execute on function public.friend_match_cosmetic_purchase(uuid, text) to service_role;
              grant execute on function public.friend_match_cosmetic_equip(uuid, text) to service_role;

              create or replace function public.friend_match_apply_disconnect_integrity()
              returns trigger
              language plpgsql
              security definer
              set search_path = public, pg_temp
              as $$
              declare
                v_loser_id uuid;
                v_disconnect_count integer;
              begin
                if tg_op <> 'UPDATE'
                  or new.status <> 'finished'
                  or new.finish_reason <> 'disconnect_forfeit'
                  or (old.status is not distinct from new.status
                      and old.finish_reason is not distinct from new.finish_reason) then
                  return new;
                end if;

                v_loser_id := case
                  when new.winner_id = new.host_id then new.guest_id
                  else new.host_id
                end;
                if v_loser_id is null then
                  return new;
                end if;

                insert into public.friend_match_integrity (
                  player_id, disconnect_count, suspicious_score
                ) values (
                  v_loser_id, 1, 5
                )
                on conflict (player_id) do update
                set disconnect_count = public.friend_match_integrity.disconnect_count + 1,
                    suspicious_score = least(100, public.friend_match_integrity.suspicious_score + 5),
                    restricted_until = case
                      when public.friend_match_integrity.disconnect_count + 1 >= 3
                        then greatest(
                          coalesce(public.friend_match_integrity.restricted_until, clock_timestamp()),
                          clock_timestamp() + interval '1 hour'
                        )
                      else public.friend_match_integrity.restricted_until
                    end,
                    updated_at = clock_timestamp()
                returning disconnect_count into v_disconnect_count;

                return new;
              end;
              $$;

              drop trigger if exists friend_match_disconnect_integrity on public.friend_matches;
              create trigger friend_match_disconnect_integrity
                after update of status, finish_reason, winner_id
                on public.friend_matches
                for each row execute function public.friend_match_apply_disconnect_integrity();

              revoke all on function public.friend_match_apply_disconnect_integrity() from public, anon, authenticated;

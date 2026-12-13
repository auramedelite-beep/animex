begin;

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

  -- Keep totalPower for the already-deployed process_state function.
  v_result := jsonb_build_object(
    'roundNumber', v_round.round_number,
    'winnerId', v_winner_id,
    'host', jsonb_build_object(
      'cardId', case v_host_choice when 'visible' then v_round.host_visible_card_id else v_round.host_hidden_card_id end,
      'choice', v_host_choice,
      'autoSelected', v_host_auto,
      'power', v_host_total,
      'totalPower', v_host_total
    ),
    'guest', jsonb_build_object(
      'cardId', case v_guest_choice when 'visible' then v_round.guest_visible_card_id else v_round.guest_hidden_card_id end,
      'choice', v_guest_choice,
      'autoSelected', v_guest_auto,
      'power', v_guest_total,
      'totalPower', v_guest_total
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

alter table public.friend_match_card_catalog
  drop constraint if exists friend_match_card_catalog_power_check;

alter table public.friend_match_card_catalog
  drop column if exists speed,
  drop column if exists intelligence,
  drop column if exists durability,
  drop column if exists energy;

alter table public.friend_match_card_catalog
  add constraint friend_match_card_catalog_power_check check (power between 10 and 200);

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

commit;

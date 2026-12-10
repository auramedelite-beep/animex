import { ANIME_CHARACTERS } from '../data/characters';
import { pickRoundModifier } from '../engine/combatEngine';
import { AnimeUniverse, MultiplayerRoomState } from '../types/game';
import { isSupabaseConfigured, supabase } from './supabase';

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function drawFourDistinctCardIds(
  animeFilter: AnimeUniverse = 'Random',
  excludeIds: string[] = []
): [string, string, string, string] {
  const base =
    animeFilter && animeFilter !== 'Random'
      ? ANIME_CHARACTERS.filter((c) => c.anime === animeFilter)
      : ANIME_CHARACTERS;
  const unused = base.filter((c) => !excludeIds.includes(c.id));
  const pool = unused.length >= 4 ? unused : base.length >= 4 ? base : ANIME_CHARACTERS;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return [shuffled[0].id, shuffled[1].id, shuffled[2].id, shuffled[3].id];
}

const LOCAL_ROOM_PREFIX = 'anime_clash_room_';

export async function createBattleRoom(
  hostId: string,
  hostName: string,
  animeFilter: AnimeUniverse = 'Random'
): Promise<{ room: MultiplayerRoomState | null; error?: string }> {
  const roomCode = generateRoomCode();
  const seed = `${roomCode}-${Date.now()}`;
  const [hv, hh, gv, gh] = drawFourDistinctCardIds(animeFilter);
  const modifier = pickRoundModifier(1, seed);

  const room: MultiplayerRoomState = {
    id: crypto.randomUUID ? crypto.randomUUID() : `room-${Date.now()}`,
    roomCode,
    hostId,
    guestId: null,
    hostName,
    guestName: null,
    status: 'waiting',
    currentRound: 1,
    maxRounds: 5,
    hostScore: 0,
    guestScore: 0,
    hostVisibleCardId: hv,
    hostHiddenCardId: hh,
    guestVisibleCardId: gv,
    guestHiddenCardId: gh,
    modifierId: modifier.id,
    hostChoice: null,
    guestChoice: null,
    animeFilter,
    usedCardIds: [hv, hh, gv, gh],
    seed,
  };

  if (isSupabaseConfigured && supabase && !hostId.startsWith('guest-')) {
    const { data, error } = await supabase
      .from('battle_rooms')
      .insert({
        room_code: roomCode,
        host_id: hostId,
        host_name: hostName,
        status: 'waiting',
        current_round: 1,
        max_rounds: 5,
        round_state: {
          hostVisibleCardId: hv,
          hostHiddenCardId: hh,
          guestVisibleCardId: gv,
          guestHiddenCardId: gh,
          modifierId: modifier.id,
          animeFilter,
          usedCardIds: [hv, hh, gv, gh],
          seed,
        },
      })
      .select()
      .single();

    if (error || !data) {
      return { room: null, error: error?.message ?? 'Failed to create room' };
    }
    return {
      room: {
        ...room,
        id: data.id,
      },
    };
  }

  // Local multi-tab fallback (works in 2 browser tabs on same device for testing)
  localStorage.setItem(`${LOCAL_ROOM_PREFIX}${roomCode}`, JSON.stringify(room));
  return { room };
}

export async function joinBattleRoom(
  roomCode: string,
  guestId: string,
  guestName: string
): Promise<{ room: MultiplayerRoomState | null; error?: string }> {
  const normalized = roomCode.trim().toUpperCase();

  if (isSupabaseConfigured && supabase && !guestId.startsWith('guest-')) {
    const { data: existing, error: fetchErr } = await supabase
      .from('battle_rooms')
      .select('*')
      .eq('room_code', normalized)
      .maybeSingle();

    if (fetchErr || !existing) {
      return { room: null, error: 'الغرفة غير موجودة أو انتهت صلاحيتها.' };
    }
    if (existing.guest_id && existing.guest_id !== guestId) {
      return { room: null, error: 'الغرفة ممتلئة بالفعل.' };
    }

    const { data: updated, error: updateErr } = await supabase
      .from('battle_rooms')
      .update({
        guest_id: guestId,
        guest_name: guestName,
        status: 'active',
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select()
      .single();

    if (updateErr || !updated) {
      return { room: null, error: updateErr?.message ?? 'تعذر الانضمام للغرفة.' };
    }

    const rs = updated.round_state || {};
    return {
      room: {
        id: updated.id,
        roomCode: updated.room_code,
        hostId: updated.host_id,
        guestId: updated.guest_id,
        hostName: updated.host_name,
        guestName: updated.guest_name,
        status: updated.status,
        currentRound: updated.current_round,
        maxRounds: updated.max_rounds,
        hostScore: updated.host_score,
        guestScore: updated.guest_score,
        hostVisibleCardId: rs.hostVisibleCardId,
        hostHiddenCardId: rs.hostHiddenCardId,
        guestVisibleCardId: rs.guestVisibleCardId,
        guestHiddenCardId: rs.guestHiddenCardId,
        modifierId: rs.modifierId,
        hostChoice: updated.host_choice,
        guestChoice: updated.guest_choice,
        seed: rs.seed,
      },
    };
  }

  // Local fallback
  const raw = localStorage.getItem(`${LOCAL_ROOM_PREFIX}${normalized}`);
  if (!raw) {
    return { room: null, error: 'الغرفة غير موجودة. تأكد من رمز الغرفة.' };
  }
  const room = JSON.parse(raw) as MultiplayerRoomState;
  room.guestId = guestId;
  room.guestName = guestName;
  room.status = 'active';
  localStorage.setItem(`${LOCAL_ROOM_PREFIX}${normalized}`, JSON.stringify(room));
  window.dispatchEvent(new StorageEvent('storage', { key: `${LOCAL_ROOM_PREFIX}${normalized}` }));
  return { room };
}

export async function submitRoomChoice(
  room: MultiplayerRoomState,
  role: 'host' | 'guest',
  choice: 'visible' | 'hidden'
): Promise<void> {
  if (isSupabaseConfigured && supabase && !room.hostId.startsWith('guest-')) {
    const patch =
      role === 'host'
        ? { host_choice: choice, updated_at: new Date().toISOString() }
        : { guest_choice: choice, updated_at: new Date().toISOString() };
    await supabase.from('battle_rooms').update(patch).eq('id', room.id);
    return;
  }

  const key = `${LOCAL_ROOM_PREFIX}${room.roomCode}`;
  const raw = localStorage.getItem(key);
  if (!raw) return;
  const latest = JSON.parse(raw) as MultiplayerRoomState;
  if (role === 'host') latest.hostChoice = choice;
  else latest.guestChoice = choice;
  localStorage.setItem(key, JSON.stringify(latest));
}

export async function advanceRoomToNextRound(
  room: MultiplayerRoomState,
  nextRound: number,
  hostScore: number,
  guestScore: number,
  finished: boolean
): Promise<void> {
  const seed = `${room.roomCode}-r${nextRound}-${Date.now()}`;
  const animeFilter = room.animeFilter ?? 'Random';
  const prevUsed = room.usedCardIds ?? [];
  const [hv, hh, gv, gh] = drawFourDistinctCardIds(animeFilter, prevUsed);
  const nextUsed = [...prevUsed, hv, hh, gv, gh];
  const modifier = pickRoundModifier(nextRound, seed);

  if (isSupabaseConfigured && supabase && !room.hostId.startsWith('guest-')) {
    await supabase
      .from('battle_rooms')
      .update({
        status: finished ? 'finished' : 'active',
        current_round: nextRound,
        host_score: hostScore,
        guest_score: guestScore,
        host_choice: null,
        guest_choice: null,
        round_state: {
          hostVisibleCardId: hv,
          hostHiddenCardId: hh,
          guestVisibleCardId: gv,
          guestHiddenCardId: gh,
          modifierId: modifier.id,
          animeFilter,
          usedCardIds: nextUsed,
          seed,
        },
        updated_at: new Date().toISOString(),
      })
      .eq('id', room.id);
    return;
  }

  const key = `${LOCAL_ROOM_PREFIX}${room.roomCode}`;
  const updated: MultiplayerRoomState = {
    ...room,
    status: finished ? 'finished' : 'active',
    currentRound: nextRound,
    hostScore,
    guestScore,
    hostChoice: null,
    guestChoice: null,
    hostVisibleCardId: hv,
    hostHiddenCardId: hh,
    guestVisibleCardId: gv,
    guestHiddenCardId: gh,
    modifierId: modifier.id,
    usedCardIds: nextUsed,
    seed,
  };
  localStorage.setItem(key, JSON.stringify(updated));
}

export function subscribeToRoom(
  room: MultiplayerRoomState,
  onUpdate: (updated: MultiplayerRoomState) => void
): () => void {
  if (isSupabaseConfigured && supabase && !room.hostId.startsWith('guest-')) {
    const channel = supabase
      .channel(`room-${room.id}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'battle_rooms',
          filter: `id=eq.${room.id}`,
        },
        (payload) => {
          const row = payload.new as Record<string, any>;
          const rs = row.round_state || {};
          onUpdate({
            id: row.id,
            roomCode: row.room_code,
            hostId: row.host_id,
            guestId: row.guest_id,
            hostName: row.host_name,
            guestName: row.guest_name,
            status: row.status,
            currentRound: row.current_round,
            maxRounds: row.max_rounds,
            hostScore: row.host_score,
            guestScore: row.guest_score,
            hostVisibleCardId: rs.hostVisibleCardId,
            hostHiddenCardId: rs.hostHiddenCardId,
            guestVisibleCardId: rs.guestVisibleCardId,
            guestHiddenCardId: rs.guestHiddenCardId,
            modifierId: rs.modifierId,
            hostChoice: row.host_choice,
            guestChoice: row.guest_choice,
            seed: rs.seed,
          });
        }
      )
      .subscribe();

    return () => {
      supabase?.removeChannel(channel);
    };
  }

  // Local storage polling + storage event for same-browser 2-tab testing
  const key = `${LOCAL_ROOM_PREFIX}${room.roomCode}`;
  let lastSnapshot = localStorage.getItem(key) ?? '';

  const check = () => {
    const raw = localStorage.getItem(key);
    if (raw && raw !== lastSnapshot) {
      lastSnapshot = raw;
      onUpdate(JSON.parse(raw) as MultiplayerRoomState);
    }
  };

  window.addEventListener('storage', check);
  const timer = window.setInterval(check, 400);
  return () => {
    window.removeEventListener('storage', check);
    clearInterval(timer);
  };
}

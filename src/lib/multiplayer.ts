import { AnimeUniverse, FriendSeasonState, MultiplayerRoomState } from '../types/game';
import { isSupabaseConfigured, supabase } from './supabase';

type CommandResponse = {
  ok: boolean;
  error?: string;
  active?: boolean;
  matchId?: string;
  roomCode?: string;
  role?: 'host' | 'guest';
  rematchMatchId?: string | null;
};

type StateResponse = {
  ok: boolean;
  error?: string;
  state?: MultiplayerRoomState;
};

type SeasonResponse = {
  ok: boolean;
  error?: string;
  season?: FriendSeasonState;
};

type ReportResponse = {
  ok: boolean;
  error?: string;
};

async function ensureSignedIn(): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Online play is unavailable until Supabase is configured.');
  }
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error(error.message);
  if (!data.session?.user) {
    throw new Error('Sign in with Google to play online with a friend.');
  }
}

async function invokeFriendMatch<T extends CommandResponse | StateResponse | SeasonResponse | ReportResponse>(
  body: Record<string, unknown>
): Promise<T> {
  await ensureSignedIn();
  const { data, error } = await supabase!.functions.invoke<T>('friend-match', { body });
  if (error) {
    if (error.context instanceof Response) {
      let serverError: string | null = null;
      try {
        const responseBody: unknown = await error.context.clone().json();
        if (
          responseBody &&
          typeof responseBody === 'object' &&
          'error' in responseBody &&
          typeof responseBody.error === 'string'
        ) {
          serverError = responseBody.error;
        }
      } catch {
        // Keep the SDK error when the response body is not JSON.
      }
      if (serverError) throw new Error(serverError);
    }
    throw new Error(error.message || 'The online match service could not be reached.');
  }
  if (!data?.ok) {
    throw new Error(data?.error || 'The online match request was rejected.');
  }
  return data;
}

async function command(
  action: string,
  values: Record<string, unknown> = {}
): Promise<CommandResponse> {
  const result = await invokeFriendMatch<CommandResponse>({
    action,
    requestId: crypto.randomUUID(),
    ...values,
  });
  return result;
}

export async function getFriendMatchState(
  matchId: string
): Promise<MultiplayerRoomState> {
  const result = await invokeFriendMatch<StateResponse>({ action: 'state', matchId });
  if (!result.state) throw new Error('The server returned no match state.');
  return result.state;
}

export async function getFriendSeasonState(): Promise<FriendSeasonState> {
  const result = await invokeFriendMatch<SeasonResponse>({ action: 'season' });
  if (!result.season) throw new Error('The server returned no seasonal ranking data.');
  return result.season;
}

export async function reportFriendMatch(
  matchId: string,
  reason: 'cheating' | 'match_collusion' | 'invalid_result' | 'abusive_behavior'
): Promise<void> {
  const result = await invokeFriendMatch<ReportResponse>({
    action: 'report',
    matchId,
    payload: { reason },
    requestId: crypto.randomUUID(),
  });
  if (!result.ok) throw new Error(result.error || 'The report could not be submitted.');
}

export async function createBattleRoom(
  animeFilter: AnimeUniverse
): Promise<MultiplayerRoomState> {
  const result = await command('create', { payload: { animeFilter } });
  if (!result.matchId) throw new Error('The server did not create a match.');
  return getFriendMatchState(result.matchId);
}

export async function joinBattleRoom(roomCode: string): Promise<MultiplayerRoomState> {
  const result = await command('join', { roomCode: roomCode.trim().toUpperCase() });
  if (!result.matchId) throw new Error('The server did not return the joined match.');
  return getFriendMatchState(result.matchId);
}

export async function findActiveFriendMatch(): Promise<
  { room: MultiplayerRoomState; role: 'host' | 'guest' } | null
> {
  const result = await command('resume');
  if (!result.active || !result.matchId || !result.role) return null;
  const room = await getFriendMatchState(result.matchId);
  return { room, role: result.role };
}

export async function markFriendMatchReady(room: MultiplayerRoomState): Promise<void> {
  await command('ready', { matchId: room.id });
}

export async function startFriendMatch(room: MultiplayerRoomState): Promise<void> {
  await command('start', { matchId: room.id, stateVersion: room.stateVersion });
}

export async function cancelFriendMatch(room: MultiplayerRoomState): Promise<void> {
  await command('cancel', { matchId: room.id });
}

export async function submitRoomChoice(
  room: MultiplayerRoomState,
  choice: 'visible' | 'hidden'
): Promise<void> {
  if (!room.roundId) throw new Error('There is no active round to submit a choice for.');
  await command('choose', {
    matchId: room.id,
    roundId: room.roundId,
    stateVersion: room.stateVersion,
    payload: { choice },
  });
}

export async function acknowledgeFriendRound(room: MultiplayerRoomState): Promise<void> {
  if (!room.roundId) throw new Error('There is no round result to acknowledge.');
  await command('acknowledge', {
    matchId: room.id,
    roundId: room.roundId,
    stateVersion: room.stateVersion,
  });
}

export async function requestFriendRematch(
  room: MultiplayerRoomState
): Promise<string | null> {
  const result = await command('rematch', { matchId: room.id });
  return result.rematchMatchId ?? null;
}

export function subscribeToRoom(
  room: MultiplayerRoomState,
  onUpdate: (updated: MultiplayerRoomState) => void,
  onError: (error: Error) => void
): () => void {
  if (!supabase || !isSupabaseConfigured) {
    onError(new Error('Online play is unavailable until Supabase is configured.'));
    return () => {};
  }

  let stopped = false;
  let inFlight = false;
  let latestVersion = room.stateVersion;
  const refresh = async () => {
    if (stopped || inFlight) return;
    inFlight = true;
    try {
      const state = await getFriendMatchState(room.id);
      if (!stopped && state.stateVersion >= latestVersion) {
        latestVersion = state.stateVersion;
        onUpdate(state);
      }
    } catch (error) {
      if (!stopped) {
        onError(error instanceof Error ? error : new Error(String(error)));
      }
    } finally {
      inFlight = false;
    }
  };

  const channel = supabase
    .channel(`friend-match-${room.id}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'friend_match_events',
        filter: `match_id=eq.${room.id}`,
      },
      () => void refresh()
    )
    .subscribe((status) => {
      if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        onError(new Error('Realtime is reconnecting; match state is still being synchronized.'));
      }
    });

  const timer = window.setInterval(() => void refresh(), 2000);
  void refresh();

  return () => {
    stopped = true;
    window.clearInterval(timer);
    void supabase?.removeChannel(channel);
  };
}

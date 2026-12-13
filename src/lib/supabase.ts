import { Capacitor } from '@capacitor/core';
import { ErrorCode, GoogleSignIn } from '@capawesome/capacitor-google-sign-in';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { STARTER_CARD_IDS } from '../data/characters';
import { MatchRecord, PlayerProfile } from '../types/game';

export const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)
  ?.replace(/\/rest\/v1\/?$/i, '')
  .replace(/\/+$/, '');
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const GOOGLE_WEB_CLIENT_ID = import.meta.env.VITE_GOOGLE_WEB_CLIENT_ID as string | undefined;
let googleSignInInitialization: Promise<void> | null = null;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('your-project-id')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    })
  : null;

const LOCAL_PROFILE_KEY = 'anime_clash_profile_v1';
const LOCAL_HISTORY_KEY = 'anime_clash_history_v1';

export function createDefaultProfile(
  id = 'guest-local',
  username = 'Shadow Challenger',
  isGuest = true,
  avatarUrl?: string
): PlayerProfile {
  return {
    id,
    username,
    avatarUrl,
    isGuest,
    xp: 0,
    level: 1,
    rankPoints: 1000,
    coins: 500,
    wins: 0,
    losses: 0,
    draws: 0,
    winStreak: 0,
    bestStreak: 0,
    unlockedCards: [...STARTER_CARD_IDS],
    achievements: [],
    lastDailyClaim: null,
    dailyStreak: 0,
  };
}

export function loadLocalProfile(): PlayerProfile | null {
  try {
    const raw = localStorage.getItem(LOCAL_PROFILE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PlayerProfile;
  } catch {
    return null;
  }
}

export function saveLocalProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(LOCAL_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore quota errors
  }
}

export function loadLocalHistory(): MatchRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as MatchRecord[];
  } catch {
    return [];
  }
}

export function saveLocalHistory(records: MatchRecord[]): void {
  try {
    localStorage.setItem(LOCAL_HISTORY_KEY, JSON.stringify(records.slice(0, 50)));
  } catch {
    // Ignore quota errors
  }
}

export async function clearMatchHistory(
  profileId: string,
  isGuest: boolean
): Promise<string | null> {
  if (supabase && !isGuest) {
    const { count: existingCount, error: countError } = await supabase
      .from('matches')
      .select('id', { count: 'exact', head: true })
      .eq('player_id', profileId);

    if (countError) return countError.message;

    const { count: deletedCount, error: deleteError } = await supabase
      .from('matches')
      .delete({ count: 'exact' })
      .eq('player_id', profileId);

    if (deleteError) return deleteError.message;
    if ((existingCount ?? 0) > 0 && deletedCount !== existingCount) {
      return 'Supabase did not delete all match records. Check the matches DELETE policy.';
    }
  }

  saveLocalHistory([]);
  return null;
}

export async function signInWithGoogle(): Promise<{ error?: string }> {
  if (!supabase) {
    return {
      error:
        'Supabase غير مُعد بعد. أضف VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY و VITE_GOOGLE_WEB_CLIENT_ID في إعدادات البناء.',
    };
  }

  if (Capacitor.isNativePlatform()) {
    if (!GOOGLE_WEB_CLIENT_ID) {
      return {
        error: 'أضف VITE_GOOGLE_WEB_CLIENT_ID لإعداد تسجيل الدخول الأصلي عبر Google.',
      };
    }

    try {
      if (!googleSignInInitialization) {
        googleSignInInitialization = GoogleSignIn.initialize({
          clientId: GOOGLE_WEB_CLIENT_ID,
        });
      }

      try {
        await googleSignInInitialization;
      } catch (error) {
        googleSignInInitialization = null;
        throw error;
      }

      const nonce = crypto.randomUUID();
      const nonceDigest = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(nonce)
      );
      const hashedNonce = Array.from(new Uint8Array(nonceDigest))
        .map((byte) => byte.toString(16).padStart(2, '0'))
        .join('');
      const googleResult = await GoogleSignIn.signIn({ nonce: hashedNonce });
      const { error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: googleResult.idToken,
        nonce,
      });

      if (error) return { error: error.message };
      return {};
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === ErrorCode.SignInCanceled
      ) {
        return {};
      }
      return { error: error instanceof Error ? error.message : String(error) };
    }
  }

  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin,
      queryParams: { apikey: SUPABASE_ANON_KEY! },
    },
  });
  if (error) return { error: error.message };
  return {};
}

export async function signOutAccount(): Promise<void> {
  if (supabase) {
    await supabase.auth.signOut();
  }
}

export async function fetchOrCreateCloudProfile(user: {
  id: string;
  email?: string;
  user_metadata?: Record<string, string>;
}): Promise<PlayerProfile> {
  if (!supabase) {
    return createDefaultProfile(user.id, 'Player', false);
  }
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  const googleAvatar =
    user.user_metadata?.avatar_url || user.user_metadata?.picture || undefined;

  if (data && !error) {
    const resolvedAvatar = data.avatar_url ?? googleAvatar;
    if (!data.avatar_url && googleAvatar) {
      await supabase
        .from('profiles')
        .update({ avatar_url: googleAvatar })
        .eq('id', user.id);
    }
    return {
      id: data.id,
      username: data.username,
      avatarUrl: resolvedAvatar,
      isGuest: false,
      xp: data.xp,
      level: data.level,
      rankPoints: data.rank_points,
      coins: data.coins,
      wins: data.wins,
      losses: data.losses,
      draws: data.draws,
      winStreak: data.win_streak,
      bestStreak: data.best_streak,
      unlockedCards: data.unlocked_cards ?? [...STARTER_CARD_IDS],
      achievements: data.achievements ?? [],
      lastDailyClaim: data.last_daily_claim,
      dailyStreak: data.daily_streak ?? 0,
    };
  }

  const name =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split('@')[0] ||
    'Anime Duelist';
  const avatar = googleAvatar;

  const fresh = createDefaultProfile(user.id, name, false, avatar);
  await supabase.from('profiles').upsert({
    id: fresh.id,
    username: fresh.username,
    avatar_url: fresh.avatarUrl ?? null,
    xp: fresh.xp,
    level: fresh.level,
    rank_points: fresh.rankPoints,
    coins: fresh.coins,
    wins: fresh.wins,
    losses: fresh.losses,
    draws: fresh.draws,
    win_streak: fresh.winStreak,
    best_streak: fresh.bestStreak,
    unlocked_cards: fresh.unlockedCards,
    achievements: fresh.achievements,
    last_daily_claim: fresh.lastDailyClaim,
    daily_streak: fresh.dailyStreak,
  });
  return fresh;
}

export async function syncProfileToCloud(profile: PlayerProfile): Promise<void> {
  saveLocalProfile(profile);
  if (!supabase || profile.isGuest) return;
  await supabase
    .from('profiles')
    .update({
      username: profile.username,
      xp: profile.xp,
      level: profile.level,
      rank_points: profile.rankPoints,
      coins: profile.coins,
      wins: profile.wins,
      losses: profile.losses,
      draws: profile.draws,
      win_streak: profile.winStreak,
      best_streak: profile.bestStreak,
      unlocked_cards: profile.unlockedCards,
      achievements: profile.achievements,
      last_daily_claim: profile.lastDailyClaim,
      daily_streak: profile.dailyStreak,
      updated_at: new Date().toISOString(),
    })
    .eq('id', profile.id);
}

export async function recordMatchToCloud(
  profileId: string,
  isGuest: boolean,
  record: MatchRecord
): Promise<void> {
  const existing = loadLocalHistory();
  saveLocalHistory([record, ...existing]);

  if (!supabase || isGuest) return;
  await supabase.from('matches').insert({
    player_id: profileId,
    opponent_name: record.opponentName,
    mode: record.mode,
    result: record.result,
    player_score: record.playerScore,
    opponent_score: record.opponentScore,
    xp_earned: record.xpEarned,
    rank_delta: record.rankDelta,
  });
}

export interface LeaderboardEntry {
  id: string;
  username: string;
  avatarUrl?: string;
  level: number;
  rankPoints: number;
  wins: number;
}

export async function fetchLeaderboard(): Promise<LeaderboardEntry[]> {
  if (!supabase) {
    return [
      { id: 'npc-1', username: 'KuroSensei', level: 18, rankPoints: 2140, wins: 84 },
      { id: 'npc-2', username: 'AkaneBlade', level: 15, rankPoints: 1890, wins: 62 },
      { id: 'npc-3', username: 'ZeroTakumi', level: 12, rankPoints: 1620, wins: 45 },
      { id: 'npc-4', username: 'HikariNova', level: 10, rankPoints: 1410, wins: 31 },
      { id: 'npc-5', username: 'RyuStorm', level: 8, rankPoints: 1240, wins: 22 },
    ];
  }
  const { data } = await supabase
    .from('profiles')
    .select('id, username, avatar_url, level, rank_points, wins')
    .order('rank_points', { ascending: false })
    .limit(20);

  return (data ?? []).map((row) => ({
    id: row.id,
    username: row.username,
    avatarUrl: row.avatar_url ?? undefined,
    level: row.level,
    rankPoints: row.rank_points,
    wins: row.wins,
  }));
}

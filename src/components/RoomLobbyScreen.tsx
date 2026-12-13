import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, Loader2, ShieldCheck, Users } from 'lucide-react';
import {
  cancelFriendMatch,
  createBattleRoom,
  findActiveFriendMatch,
  getFriendMatchState,
  joinBattleRoom,
  markFriendMatchReady,
  startFriendMatch,
  subscribeToRoom,
} from '../lib/multiplayer';
import { AnimeUniverse, MultiplayerRoomState, PlayerProfile } from '../types/game';
import { soundEngine } from '../utils/sound';

interface Props {
  profile: PlayerProfile;
  animeFilter: AnimeUniverse;
  lang: 'ar' | 'en';
  onMatchReady: (room: MultiplayerRoomState, role: 'host' | 'guest') => void;
  onBack: () => void;
}

export const RoomLobbyScreen: React.FC<Props> = ({
  profile,
  animeFilter,
  lang,
  onMatchReady,
  onBack,
}) => {
  const [joinCode, setJoinCode] = useState('');
  const [room, setRoom] = useState<MultiplayerRoomState | null>(null);
  const [role, setRole] = useState<'host' | 'guest' | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionLatency, setConnectionLatency] = useState<number | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (profile.isGuest) return;
    let cancelled = false;
    void findActiveFriendMatch()
      .then((activeMatch) => {
        if (cancelled || !activeMatch) return;
        startedRef.current = false;
        setRoom(activeMatch.room);
        setRole(activeMatch.role);
        if (['starting', 'round_active', 'round_result'].includes(activeMatch.room.status)) {
          startedRef.current = true;
          onMatchReady(activeMatch.room, activeMatch.role);
        }
      })
      .catch((resumeError) => {
        if (!cancelled) {
          setError(resumeError instanceof Error ? resumeError.message : String(resumeError));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [profile.id, profile.isGuest, onMatchReady]);

  useEffect(() => {
    if (!room || !role) return;
    return subscribeToRoom(
      room,
      (updated) => {
        setRoom(updated);
        if (
          !startedRef.current &&
          ['starting', 'round_active', 'round_result', 'finished'].includes(updated.status)
        ) {
          startedRef.current = true;
          onMatchReady(updated, role);
        }
      },
      (syncError) => setError(syncError.message)
    );
  }, [room?.id, role, onMatchReady]);

  const handleCreate = async () => {
    if (profile.isGuest) {
      setError(lang === 'ar' ? 'سجّل الدخول بحساب Google للعب عبر الإنترنت.' : 'Sign in with Google to play online.');
      return;
    }
    setLoading(true);
    setError(null);
    soundEngine.playTap();
    try {
      const created = await createBattleRoom(animeFilter);
      startedRef.current = false;
      setRoom(created);
      setRole('host');
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : String(createError));
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    if (profile.isGuest) {
      setError(lang === 'ar' ? 'سجّل الدخول بحساب Google للعب عبر الإنترنت.' : 'Sign in with Google to play online.');
      return;
    }
    if (joinCode.trim().length !== 6) {
      setError(lang === 'ar' ? 'أدخل رمز الغرفة المكوّن من 6 أحرف.' : 'Enter a valid six-character room code.');
      return;
    }
    setLoading(true);
    setError(null);
    soundEngine.playTap();
    try {
      const joined = await joinBattleRoom(joinCode);
      startedRef.current = false;
      setRoom(joined);
      setRole(joined.role);
    } catch (joinError) {
      setError(joinError instanceof Error ? joinError.message : String(joinError));
    } finally {
      setLoading(false);
    }
  };

  const handleReady = async () => {
    if (!room) return;
    setLoading(true);
    setError(null);
    try {
      const requestStartedAt = performance.now();
      const currentRoom = await getFriendMatchState(room.id);
      const latency = Math.round(performance.now() - requestStartedAt);
      setConnectionLatency(latency);
      setRoom(currentRoom);
      await markFriendMatchReady(currentRoom);
    } catch (readyError) {
      setError(readyError instanceof Error ? readyError.message : String(readyError));
    } finally {
      setLoading(false);
    }
  };

  const handleStart = async () => {
    if (!room) return;
    setLoading(true);
    setError(null);
    try {
      await startFriendMatch(room);
    } catch (startError) {
      setError(startError instanceof Error ? startError.message : String(startError));
    } finally {
      setLoading(false);
    }
  };

  const handleBack = async () => {
    if (room && role === 'host' && ['waiting', 'ready'].includes(room.status)) {
      setLoading(true);
      try {
        await cancelFriendMatch(room);
      } catch (cancelError) {
        setError(cancelError instanceof Error ? cancelError.message : String(cancelError));
        setLoading(false);
        return;
      }
    }
    onBack();
  };

  const copyCode = async () => {
    if (!room) return;
    try {
      await navigator.clipboard.writeText(room.roomCode);
      setCopied(true);
      soundEngine.playTap();
      window.setTimeout(() => setCopied(false), 1800);
    } catch (copyError) {
      setError(copyError instanceof Error ? copyError.message : String(copyError));
    }
  };

  const showLobby = Boolean(room && role);

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-safe space-y-5">
      <header className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => void handleBack()}
          disabled={loading}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95"
        >
          <ArrowRight className={`w-5 h-5 ${lang === 'en' ? 'rotate-180' : ''}`} />
        </button>
        <div>
          <h1 className="text-lg font-black text-white">
            {lang === 'ar' ? 'غرفة اللعب الخاصة' : 'Private Battle Room'}
          </h1>
          <p className="text-xs text-slate-400">
            {lang === 'ar' ? 'مباراة مباشرة بين لاعبين مسجلين' : 'Live match between signed-in players'}
          </p>
        </div>
      </header>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200 text-center">
          {error}
        </div>
      )}

      {!showLobby ? (
        <div className="space-y-4">
          <div className="rounded-3xl bg-[#11151d] border border-purple-500/35 p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-purple-400" />
              <h2 className="text-base font-extrabold text-white">
                {lang === 'ar' ? 'إنشاء غرفة جديدة' : 'Create Private Room'}
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              {lang === 'ar'
                ? 'أنشئ رمزاً خاصاً وشاركه مع صديقك.'
                : 'Create a private code and share it with your friend.'}
            </p>
            <button
              type="button"
              onClick={() => void handleCreate()}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 font-black text-sm text-white active:scale-95 transition disabled:opacity-50"
            >
              {loading ? (lang === 'ar' ? 'جاري الإنشاء...' : 'Creating...') : (lang === 'ar' ? 'إنشاء غرفة والحصول على الرمز' : 'Create Room')}
            </button>
          </div>

          <div className="rounded-3xl bg-[#11151d] border border-cyan-500/35 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-white">
              {lang === 'ar' ? 'الدخول إلى غرفة صديق' : 'Join Friend Room'}
            </h2>
            <input
              type="text"
              value={joinCode}
              onChange={(event) => setJoinCode(event.target.value.toUpperCase())}
              maxLength={6}
              placeholder={lang === 'ar' ? 'أدخل رمز الغرفة' : 'ENTER 6-CHARACTER CODE'}
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 font-display text-center text-lg font-black tracking-[0.2em] text-cyan-300 uppercase focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={() => void handleJoin()}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-black text-sm text-white active:scale-95 transition disabled:opacity-50"
            >
              {lang === 'ar' ? 'انضمام للغرفة' : 'Join Room'}
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#11151d] border border-purple-500/45 p-5 space-y-4">
          <div className="text-center space-y-2">
            <p className="text-xs text-slate-400">
              {lang === 'ar' ? 'رمز الغرفة' : 'ROOM CODE'}
            </p>
            <div className="flex items-center justify-center gap-2">
              <div className="px-5 py-2 rounded-xl bg-black/50 border border-cyan-400/50 font-display text-2xl font-black tracking-[0.25em] text-cyan-300">
                {room!.roomCode}
              </div>
              <button
                type="button"
                onClick={() => void copyCode()}
                className="p-3 rounded-xl bg-white/10 text-white active:scale-95"
                aria-label="Copy Room Code"
              >
                {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <LobbyPlayer
              name={room!.hostName}
              avatarUrl={room!.hostAvatarUrl}
              isReady={role === 'host' ? room!.meReady : room!.opponentReady}
              connected={role === 'host' ? room!.meConnected : room!.opponentConnected}
              label={lang === 'ar' ? 'اللاعب الأول — المضيف' : 'Player 1 — Host'}
              lang={lang}
            />
            <LobbyPlayer
              name={room!.guestName}
              avatarUrl={room!.guestAvatarUrl}
              isReady={role === 'guest' ? room!.meReady : room!.opponentReady}
              connected={role === 'guest' ? room!.meConnected : room!.opponentConnected}
              label={lang === 'ar' ? 'اللاعب الثاني' : 'Player 2'}
              lang={lang}
            />
          </div>

          <p className="text-center text-xs text-slate-300">
            {['cancelled', 'aborted'].includes(room!.status)
              ? lang === 'ar' ? 'أُغلقت هذه الغرفة.' : 'This room has been closed.'
              : !room!.guestId
              ? lang === 'ar' ? 'بانتظار انضمام صديقك...' : 'Waiting for your friend to join...'
              : room!.status === 'starting'
              ? lang === 'ar' ? 'تبدأ المباراة الآن...' : 'The match is starting...'
              : room!.opponentReady
              ? lang === 'ar' ? 'صديقك جاهز للمباراة.' : 'Your friend is ready.'
              : lang === 'ar' ? 'يجب أن يؤكد اللاعبان الاستعداد.' : 'Both players must confirm readiness.'}
          </p>

          {connectionLatency !== null && (
            <p
              role="status"
              className={`text-center text-[11px] font-bold ${
                connectionLatency < 200
                  ? 'text-emerald-300'
                  : connectionLatency < 500
                  ? 'text-amber-300'
                  : 'text-rose-300'
              }`}
            >
              {lang === 'ar'
                ? `زمن استجابة الخادم: ${connectionLatency} مللي ثانية`
                : `Server response: ${connectionLatency} ms`}
              {connectionLatency >= 500 &&
                (lang === 'ar' ? ' — قد تواجه تأخرًا.' : ' — lag may occur.')}
            </p>
          )}

          {['cancelled', 'aborted'].includes(room!.status) ? (
            <button
              type="button"
              onClick={onBack}
              className="w-full py-3 rounded-xl bg-white/10 border border-white/10 font-bold text-sm text-white"
            >
              {lang === 'ar' ? 'العودة' : 'Return'}
            </button>
          ) : room!.status !== 'starting' && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void handleReady()}
                disabled={loading || room!.meReady || !room!.guestId}
                className="flex-1 py-3 rounded-xl bg-white/10 border border-white/10 font-bold text-sm text-white disabled:opacity-40"
              >
                {room!.meReady
                  ? lang === 'ar' ? 'أنت جاهز' : "You're Ready"
                  : lang === 'ar' ? 'أنا جاهز' : "I'm Ready"}
              </button>
              {role === 'host' && (
                <button
                  type="button"
                  onClick={() => void handleStart()}
                  disabled={loading || room!.status !== 'ready' || !room!.meReady || !room!.opponentReady}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-black text-sm text-white disabled:opacity-40"
                >
                  {lang === 'ar' ? 'ابدأ المباراة' : 'Start Match'}
                </button>
              )}
            </div>
          )}

          <div className="flex items-center justify-center gap-2 text-[10px] text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'الاختيارات والنتائج محفوظة على الخادم' : 'Choices and results are secured on the server'}
          </div>
          {loading && <Loader2 className="w-5 h-5 animate-spin text-cyan-300 mx-auto" />}
        </div>
      )}
    </div>
  );
};

const LobbyPlayer: React.FC<{
  name: string | null;
  avatarUrl: string | null;
  isReady: boolean;
  connected: boolean;
  label: string;
  lang: 'ar' | 'en';
}> = ({ name, avatarUrl, isReady, connected, label, lang }) => (
  <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black/30 border border-white/10">
    <div className="flex items-center gap-3 min-w-0">
      {avatarUrl ? (
        <img src={avatarUrl} alt="" className="w-10 h-10 rounded-full object-cover border border-white/15" />
      ) : (
        <div className="w-10 h-10 rounded-full bg-purple-500/15 border border-purple-400/30 flex items-center justify-center text-sm font-black text-purple-200">
          {name?.slice(0, 1).toUpperCase() ?? '?'}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-[10px] text-slate-400">{label}</p>
        <p className="text-sm font-bold text-white truncate">
          {name || (lang === 'ar' ? 'بانتظار اللاعب...' : 'Waiting for player...')}
        </p>
      </div>
    </div>
    <span className={`shrink-0 text-[10px] font-bold ${connected ? 'text-emerald-300' : 'text-rose-300'}`}>
      {connected
        ? isReady
          ? lang === 'ar' ? 'جاهز' : 'READY'
          : lang === 'ar' ? 'متصل' : 'CONNECTED'
        : lang === 'ar' ? 'غير متصل' : 'OFFLINE'}
    </span>
  </div>
);

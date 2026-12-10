import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Loader2, Users } from 'lucide-react';
import { createBattleRoom, joinBattleRoom, subscribeToRoom } from '../lib/multiplayer';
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
  const [createdRoom, setCreatedRoom] = useState<MultiplayerRoomState | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!createdRoom) return;
    const unsub = subscribeToRoom(createdRoom, (updated) => {
      setCreatedRoom(updated);
      if (updated.status === 'active' && updated.guestId) {
        soundEngine.playWin();
        onMatchReady(updated, 'host');
      }
    });
    return unsub;
  }, [createdRoom, onMatchReady]);

  const handleCreate = async () => {
    setLoading(true);
    setError(null);
    soundEngine.playTap();
    const { room, error: err } = await createBattleRoom(
      profile.id,
      profile.username,
      animeFilter
    );
    setLoading(false);
    if (err || !room) {
      setError(err || 'Error creating room');
      return;
    }
    setCreatedRoom(room);
  };

  const handleJoin = async () => {
    if (joinCode.trim().length < 4) {
      setError(lang === 'ar' ? 'أدخل رمز الغرفة الصحيح.' : 'Enter a valid room code.');
      return;
    }
    setLoading(true);
    setError(null);
    soundEngine.playTap();
    const { room, error: err } = await joinBattleRoom(
      joinCode,
      profile.id,
      profile.username
    );
    setLoading(false);
    if (err || !room) {
      setError(err || 'Unable to join room');
      return;
    }
    soundEngine.playWin();
    onMatchReady(room, 'guest');
  };

  const copyCode = () => {
    if (!createdRoom) return;
    navigator.clipboard?.writeText(createdRoom.roomCode);
    setCopied(true);
    soundEngine.playTap();
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-safe space-y-5">
      <header className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95"
        >
          <ArrowRight className={`w-5 h-5 ${lang === 'en' ? 'rotate-180' : ''}`} />
        </button>
        <div>
          <h1 className="text-lg font-black text-white">
            {lang === 'ar' ? 'غرفة اللعب الخاصة' : 'Private Battle Room'}
          </h1>
          <p className="text-xs text-slate-400">
            {lang === 'ar' ? 'العب ضد صديقك عبر الإنترنت' : 'Play online with a friend'}
          </p>
        </div>
      </header>

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200 text-center">
          {error}
        </div>
      )}

      {!createdRoom ? (
        <div className="space-y-4">
          {/* Create Room Card */}
          <div className="rounded-3xl bg-[#0e1228] border border-purple-500/35 p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <Users className="w-5 h-5 text-purple-400" />
              <h2 className="text-base font-extrabold text-white">
                {lang === 'ar' ? 'إنشاء غرفة جديدة' : 'Create Private Room'}
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              {lang === 'ar'
                ? 'احصل على رمز غرفة وأرسله لصديقك لبدء المواجهة المتزامنة.'
                : 'Generate a Room Code and share it with your friend.'}
            </p>
            <button
              type="button"
              onClick={handleCreate}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-blue-600 font-black text-sm text-white active:scale-95 transition"
            >
              {loading
                ? lang === 'ar'
                  ? 'جاري الإنشاء...'
                  : 'Creating...'
                : lang === 'ar'
                ? 'إنشاء غرفة والحصول على الرمز'
                : 'Create Room'}
            </button>
          </div>

          {/* Join Room Card */}
          <div className="rounded-3xl bg-[#0e1228] border border-cyan-500/35 p-5 space-y-3">
            <h2 className="text-base font-extrabold text-white">
              {lang === 'ar' ? 'الدخول إلى غرفة صديق' : 'Join Friend Room'}
            </h2>
            <input
              type="text"
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              maxLength={8}
              placeholder={lang === 'ar' ? 'أدخل رمز الغرفة (مثال: A7K9P2)' : 'ENTER CODE (e.g. A7K9P2)'}
              className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/15 font-display text-center text-lg font-black tracking-[0.2em] text-cyan-300 uppercase focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={handleJoin}
              disabled={loading}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 font-black text-sm text-white active:scale-95 transition"
            >
              {lang === 'ar' ? 'انضمام للمعركة' : 'Join Battle'}
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#0e1228] border border-purple-500/45 p-6 text-center space-y-4">
          <Loader2 className="w-10 h-10 text-cyan-300 animate-spin mx-auto" />
          <div>
            <p className="text-sm font-bold text-slate-300">
              {lang === 'ar' ? 'بانتظار دخول صديقك...' : 'Waiting for friend to join...'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {lang === 'ar' ? 'شارك هذا الرمز معه:' : 'Share this Room Code:'}
            </p>
          </div>

          <div className="flex items-center justify-center gap-2">
            <div className="px-6 py-3 rounded-2xl bg-black/50 border border-cyan-400/50 font-display text-2xl font-black tracking-[0.25em] text-cyan-300">
              {createdRoom.roomCode}
            </div>
            <button
              type="button"
              onClick={copyCode}
              className="p-3.5 rounded-2xl bg-white/10 text-white active:scale-95"
              aria-label="Copy Room Code"
            >
              {copied ? <Check className="w-5 h-5 text-emerald-400" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>

          <p className="text-[11px] text-slate-400">
            {lang === 'ar'
              ? 'ستبدأ المباراة تلقائياً فور دخول اللاعب الثاني!'
              : 'Match starts automatically once Player 2 connects!'}
          </p>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  Crown,
  Gift,
  HelpCircle,
  Sparkles,
  Swords,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { AnimeUniverse, GameMode, GameSettings, PlayerProfile, ScreenType } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';
import { ANIME_CHARACTERS, ANIME_SERIES } from '../data/characters';

interface Props {
  profile: PlayerProfile;
  settings: GameSettings;
  canClaimFirstTimeReward: boolean;
  onClaimFirstTimeReward: () => void;
  onChooseAnimeMode: (anime: AnimeUniverse, mode: 'ai' | 'friend') => void;
  onStartQuickMode: (mode: GameMode) => void;
  onNavigate: (screen: ScreenType) => void;
  onToggleSound: () => void;
}

export const MainMenu: React.FC<Props> = ({
  profile,
  settings,
  canClaimFirstTimeReward,
  onClaimFirstTimeReward,
  onChooseAnimeMode,
  onStartQuickMode,
  onNavigate,
  onToggleSound,
}) => {
  const lang = settings.lang;
  const xpNeeded = profile.level * 250;
  const xpPct = Math.min(100, Math.round((profile.xp / xpNeeded) * 100));
  const [selectedAnime, setSelectedAnime] = useState<AnimeUniverse | null>(null);

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-24 space-y-4">
      {/* Top Profile & Sound Bar */}
      <header className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="flex items-center gap-2.5 text-start active:scale-95 transition"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 p-[2px]">
            <div className="w-full h-full rounded-2xl bg-[#0b0e13] flex items-center justify-center font-display font-black text-sm text-cyan-300">
              L{profile.level}
            </div>
          </div>
          <div>
            <p className="text-sm font-extrabold text-white leading-tight truncate max-w-[160px]">
              {profile.username}
            </p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-24 h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
              <span className="text-[10px] text-slate-400 font-display">{profile.rankPoints} RP</span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span className="text-[10px] font-black text-emerald-200">
              {lang === 'ar' ? '100% مجاني' : 'ALL FREE'}
            </span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 active:scale-95"
            aria-label="Sound"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-cyan-300" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Hero Banner */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="app-menu-hero relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#22202a] via-[#141821] to-[#201b1a] border border-purple-400/35 p-5 shadow-[0_0_32px_rgba(213,176,92,0.14)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="app-menu-season inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-[10px] font-bold text-cyan-200">
              <Zap className="w-3 h-3" /> SEASON 1
            </span>
            <h2 className="app-menu-title mt-2 font-display text-2xl font-black text-white leading-tight">
              ANIME CLASH
            </h2>
            <p className="app-menu-subtitle text-sm text-purple-200 font-bold leading-relaxed">
              {lang === 'ar'
                ? 'المكشوفة أم المخفية؟ قرارك في 20 ثانية!'
                : 'Visible or Hidden? Decide in 20 seconds!'}
            </p>
          </div>
          <div className="app-menu-mystery-card w-16 h-20 rounded-xl bg-purple-950/80 border-2 border-purple-400/60 flex items-center justify-center shadow-lg rotate-6">
            <HelpCircle className="app-menu-mystery-icon w-9 h-9 text-cyan-300" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            soundEngine.playLockIn();
            triggerHaptic('medium');
            onNavigate('mode_select');
          }}
          className="mt-4 w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-black text-base text-white flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30 active:scale-95 transition"
        >
          <Swords className="w-5 h-5" />
          {lang === 'ar' ? 'ابدأ المعركة الآن' : 'ENTER BATTLE ARENA'}
        </button>
      </motion.div>

      <section className="space-y-2.5" aria-labelledby="anime-worlds-heading">
        <div className="flex items-end justify-between px-1">
          <div>
            <h3 id="anime-worlds-heading" className="text-sm font-black text-white">
              {lang === 'ar' ? 'عوالم الأنمي المتاحة' : 'Available Anime Worlds'}
            </h3>
            <p className="mt-0.5 text-[10px] text-slate-400">
              {lang === 'ar'
                ? `${ANIME_CHARACTERS.length} شخصية عبر ${ANIME_SERIES.length - 1} عوالم`
                : `${ANIME_CHARACTERS.length} characters across ${ANIME_SERIES.length - 1} worlds`}
            </p>
          </div>
          <Sparkles className="mb-1 h-4 w-4 text-amber-300" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          {ANIME_SERIES.filter((series) => series !== 'All').map((series, index) => {
            const characterCount = ANIME_CHARACTERS.filter(
              (character) => character.anime === series
            ).length;

            return (
              <button
                key={series}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  triggerHaptic('light');
                  setSelectedAnime(series);
                }}
                aria-haspopup="dialog"
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-3 text-start transition hover:border-amber-300/40 active:scale-[0.98]"
              >
                <span className="font-display text-[9px] font-bold tracking-[0.18em] text-cyan-300/80">
                  UNIVERSE 0{index + 1}
                </span>
                <p className="mt-1 text-sm font-extrabold text-white">{series}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">
                  {lang === 'ar'
                    ? `${characterCount} شخصية`
                    : `${characterCount} characters`}
                </p>
                <span className="absolute inset-y-3 start-0 w-0.5 rounded-full bg-gradient-to-b from-amber-300/80 to-purple-400/60" />
              </button>
            );
          })}
        </div>
      </section>

      <AnimatePresence>
        {selectedAnime && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAnime(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="anime-mode-heading"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-sm space-y-4 rounded-3xl border border-amber-300/20 bg-[#11151d] p-5 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300">
                    {selectedAnime}
                  </p>
                  <h2 id="anime-mode-heading" className="mt-1 text-lg font-black text-white">
                    {lang === 'ar' ? 'اختر نوع المواجهة' : 'Choose Battle Mode'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAnime(null)}
                  aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playLockIn();
                    triggerHaptic('medium');
                    onChooseAnimeMode(selectedAnime, 'ai');
                    setSelectedAnime(null);
                  }}
                  className="flex min-h-32 flex-col items-start justify-between rounded-2xl border border-amber-300/25 bg-gradient-to-br from-amber-300/10 to-purple-500/10 p-4 text-start transition hover:border-amber-300/50 active:scale-[0.98]"
                >
                  <Bot className="h-6 w-6 text-amber-300" />
                  <span>
                    <span className="block text-sm font-black text-white">
                      {lang === 'ar' ? 'ضد AI' : 'VS AI'}
                    </span>
                    <span className="mt-1 block text-[10px] text-slate-400">
                      {lang === 'ar' ? 'اختر مستوى الصعوبة' : 'Choose difficulty'}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playLockIn();
                    triggerHaptic('medium');
                    onChooseAnimeMode(selectedAnime, 'friend');
                    setSelectedAnime(null);
                  }}
                  className="flex min-h-32 flex-col items-start justify-between rounded-2xl border border-purple-300/25 bg-gradient-to-br from-purple-400/10 to-cyan-500/10 p-4 text-start transition hover:border-purple-300/50 active:scale-[0.98]"
                >
                  <Users className="h-6 w-6 text-purple-300" />
                  <span>
                    <span className="block text-sm font-black text-white">
                      {lang === 'ar' ? 'ضد صديق' : 'VS Friend'}
                    </span>
                    <span className="mt-1 block text-[10px] text-slate-400">
                      {lang === 'ar' ? 'أنشئ غرفة أو انضم' : 'Create or join a room'}
                    </span>
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* One-time first-time XP reward */}
      {canClaimFirstTimeReward && (
        <button
          type="button"
          onClick={onClaimFirstTimeReward}
          className="w-full rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-cyan-400/45 p-3.5 flex items-center justify-between active:scale-95 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/25 flex items-center justify-center">
              <Gift className="w-5 h-5 text-cyan-300 animate-bounce" />
            </div>
            <div className="text-start">
              <p className="text-xs font-extrabold text-cyan-200">
                {lang === 'ar' ? 'مكافأة ترحيبية لمرة واحدة!' : 'One-Time Welcome Reward!'}
              </p>
              <p className="text-[11px] text-slate-300">
                {lang === 'ar' ? 'اضغط لاستلام مكافأة XP الأولى' : 'Claim your first-time XP reward'}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-xl bg-cyan-400 text-slate-950 text-xs font-black">
            {lang === 'ar' ? 'استلام' : 'CLAIM'}
          </span>
        </button>
      )}

      {/* Quick Modes Grid */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onStartQuickMode('ai_normal');
          }}
          className="rounded-2xl bg-[#11151d] border border-cyan-500/30 p-3.5 text-start active:scale-95 transition"
        >
          <Bot className="w-6 h-6 text-cyan-400 mb-2" />
          <p className="text-sm font-extrabold text-white">
            {lang === 'ar' ? 'ضد الذكاء AI' : 'VS AI Quick'}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {lang === 'ar' ? 'تحدي فوري 10 جولات' : 'Instant 10-round duel'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onNavigate('lobby');
          }}
          className="rounded-2xl bg-[#11151d] border border-purple-500/30 p-3.5 text-start active:scale-95 transition"
        >
          <Users className="w-6 h-6 text-purple-400 mb-2" />
          <p className="text-sm font-extrabold text-white">
            {lang === 'ar' ? 'تحدي صديق' : 'VS Friend'}
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            {lang === 'ar' ? 'غرفة خاصة برمز' : 'Private Room Code'}
          </p>
        </button>
      </div>

      {/* Ranked Mode Card */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playTap();
          onStartQuickMode('ranked');
        }}
        className="w-full rounded-2xl bg-[#11151d] border border-amber-500/30 p-3.5 flex items-center justify-between active:scale-95 transition"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/15 flex items-center justify-center">
            <Crown className="w-5 h-5 text-amber-400" />
          </div>
          <div className="text-start">
            <p className="text-sm font-extrabold text-white">
              {lang === 'ar' ? 'النمط التنافسي Ranked' : 'Ranked Arena'}
            </p>
            <p className="text-[11px] text-slate-400">
              {lang === 'ar'
                ? `نقاطك الحالية: ${profile.rankPoints} RP`
                : `Current Rating: ${profile.rankPoints} RP`}
            </p>
          </div>
        </div>
        <span className="text-xs font-bold text-amber-300">
          {lang === 'ar' ? 'العب ←' : 'Play →'}
        </span>
      </button>
    </div>
  );
};

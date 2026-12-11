import React from 'react';
import { motion } from 'framer-motion';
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
  Zap,
} from 'lucide-react';
import { GameMode, GameSettings, PlayerProfile, ScreenType } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';

interface Props {
  profile: PlayerProfile;
  settings: GameSettings;
  canClaimDaily: boolean;
  onClaimDaily: () => void;
  onStartQuickMode: (mode: GameMode) => void;
  onNavigate: (screen: ScreenType) => void;
  onToggleSound: () => void;
}

export const MainMenu: React.FC<Props> = ({
  profile,
  settings,
  canClaimDaily,
  onClaimDaily,
  onStartQuickMode,
  onNavigate,
  onToggleSound,
}) => {
  const lang = settings.lang;
  const xpNeeded = profile.level * 250;
  const xpPct = Math.min(100, Math.round((profile.xp / xpNeeded) * 100));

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
            <div className="w-full h-full rounded-2xl bg-[#0b0e22] flex items-center justify-center font-display font-black text-sm text-cyan-300">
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
        className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#1b103f] via-[#0e1538] to-[#270c2b] border border-purple-400/35 p-5 shadow-[0_0_32px_rgba(168,85,247,0.22)]"
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-[10px] font-bold text-cyan-200">
              <Zap className="w-3 h-3" /> SEASON 1
            </span>
            <h2 className="mt-2 font-display text-2xl font-black text-white leading-tight">
              ANIME CLASH
            </h2>
            <p className="text-xs text-purple-200 font-bold">
              {lang === 'ar'
                ? 'المكشوفة أم المخفية؟ قرارك في 20 ثانية!'
                : 'Visible or Hidden? Decide in 20 seconds!'}
            </p>
          </div>
          <div className="w-16 h-20 rounded-xl bg-purple-950/80 border-2 border-purple-400/60 flex items-center justify-center shadow-lg rotate-6">
            <HelpCircle className="w-8 h-8 text-cyan-300" />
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

      {/* Daily XP Reward Banner */}
      {canClaimDaily && (
        <button
          type="button"
          onClick={onClaimDaily}
          className="w-full rounded-2xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-cyan-400/45 p-3.5 flex items-center justify-between active:scale-95 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/25 flex items-center justify-center">
              <Gift className="w-5 h-5 text-cyan-300 animate-bounce" />
            </div>
            <div className="text-start">
              <p className="text-xs font-extrabold text-cyan-200">
                {lang === 'ar' ? 'مكافأة الخبرة اليومية جاهزة!' : 'Daily XP Boost Ready!'}
              </p>
              <p className="text-[11px] text-slate-300">
                {lang === 'ar' ? 'اضغط لاستلام نقاط XP مجانية' : 'Tap to claim free XP boost'}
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
          className="rounded-2xl bg-[#0e1228] border border-cyan-500/30 p-3.5 text-start active:scale-95 transition"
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
          className="rounded-2xl bg-[#0e1228] border border-purple-500/30 p-3.5 text-start active:scale-95 transition"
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
        className="w-full rounded-2xl bg-[#0e1228] border border-amber-500/30 p-3.5 flex items-center justify-between active:scale-95 transition"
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

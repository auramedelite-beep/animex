import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Brain, Gauge, Flame, HelpCircle } from 'lucide-react';
import { RARITY_CONFIG } from '../data/characters';
import { getTotalPower } from '../engine/combatEngine';
import { AnimeCard } from '../types/game';
import { CharacterArt } from './CharacterArt';

interface Props {
  card?: AnimeCard;
  faceDown?: boolean;
  selected?: boolean;
  disabled?: boolean;
  compact?: boolean;
  revealBurst?: boolean;
  showStatsProgressive?: boolean;
  lang?: 'ar' | 'en';
  onClick?: () => void;
  className?: string;
}

export const AnimeCardView: React.FC<Props> = ({
  card,
  faceDown = false,
  selected = false,
  disabled = false,
  revealBurst = false,
  showStatsProgressive = false,
  lang = 'ar',
  onClick,
  className = '',
}) => {
  const rarity = card ? RARITY_CONFIG[card.rarity] : RARITY_CONFIG.Epic;
  const totalPower = card ? getTotalPower(card) : 0;

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.96 }}
      animate={{
        scale: selected ? 1.02 : 1,
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`relative block perspective-1200 text-start focus:outline-none touch-manipulation ${
        disabled ? 'cursor-default' : 'cursor-pointer'
      } ${className}`}
    >
      {/* Reveal Light Burst */}
      {revealBurst && (
        <motion.div
          initial={{ opacity: 0.95, scale: 0.75 }}
          animate={{ opacity: 0, scale: 1.35 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-tr from-purple-500 via-cyan-400 to-rose-500 blur-xl z-20"
        />
      )}

      {/* Selected Neon Ring */}
      {selected && (
        <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500 via-cyan-400 to-rose-500 opacity-85 blur-[4px] z-0" />
      )}

      {/* 3D Flip Container */}
      <motion.div
        animate={{ rotateY: faceDown ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full preserve-3d z-10"
      >
        {/* === FRONT FACE (Revealed Character) === */}
        <div
          className={`backface-hidden absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-[#0b0e1e] border-2 ${
            rarity.border
          } ${rarity.glow} flex flex-col`}
        >
          {card ? (
            <>
              {/* Character Portrait Area */}
              <div className="relative flex-1 min-h-0 overflow-hidden">
                <CharacterArt card={card} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e1e] via-[#0b0e1e]/25 to-black/50" />

                {/* Top Rarity Badge */}
                <div className="absolute top-1.5 inset-x-1.5 flex items-center justify-between gap-1">
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase ${rarity.badgeBg} text-white shadow truncate`}
                  >
                    {card.rarity}
                  </span>
                </div>

                {/* Bottom Name + Total Power Row */}
                <div className="absolute bottom-1.5 inset-x-1.5 flex items-end justify-between gap-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-white leading-tight truncate drop-shadow">
                      {card.name}
                    </p>
                    <p className="text-[9px] text-slate-300/90 truncate">
                      {card.anime}
                    </p>
                  </div>
                  <div className="shrink-0 flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-black/80 border border-amber-400/40">
                    <Flame className="w-3 h-3 text-amber-400" />
                    <span className="font-display text-xs font-black text-amber-300">
                      {totalPower}
                    </span>
                  </div>
                </div>
              </div>

              {/* Core Stats Grid (5 Stats) */}
              <div className="shrink-0 px-1.5 py-1.5 bg-[#0a0d1c] border-t border-white/5">
                <div className="grid grid-cols-5 gap-1 text-center">
                  <StatMini
                    icon={<Flame className="w-2.5 h-2.5 text-rose-400" />}
                    label="PWR"
                    value={card.power}
                    animate={showStatsProgressive}
                    delay={0.05}
                  />
                  <StatMini
                    icon={<Gauge className="w-2.5 h-2.5 text-cyan-400" />}
                    label="SPD"
                    value={card.speed}
                    animate={showStatsProgressive}
                    delay={0.12}
                  />
                  <StatMini
                    icon={<Brain className="w-2.5 h-2.5 text-purple-400" />}
                    label="INT"
                    value={card.intelligence}
                    animate={showStatsProgressive}
                    delay={0.19}
                  />
                  <StatMini
                    icon={<Shield className="w-2.5 h-2.5 text-emerald-400" />}
                    label="DEF"
                    value={card.durability}
                    animate={showStatsProgressive}
                    delay={0.26}
                  />
                  <StatMini
                    icon={<Zap className="w-2.5 h-2.5 text-amber-400" />}
                    label="ENG"
                    value={card.energy}
                    animate={showStatsProgressive}
                    delay={0.33}
                  />
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* === BACK FACE (Mysterious Hidden Card) === */}
        <div className="backface-hidden rotate-y-180 absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#140b2e] via-[#090d24] to-[#1e0924] border-2 border-purple-400/75 shadow-[0_0_26px_rgba(168,85,247,0.45)] flex flex-col items-center justify-center p-3">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer" />
          </div>

          <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-dashed border-cyan-400/60 bg-purple-950/50 shadow-[0_0_20px_rgba(34,211,238,0.35)]">
            <HelpCircle className="w-8 h-8 text-cyan-300 animate-pulse" />
          </div>

          <p className="mt-2.5 font-display text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-rose-300 uppercase text-center">
            HIDDEN POWER
          </p>
          <p className="mt-1 text-[10px] font-bold text-purple-200/90 text-center">
            {lang === 'ar' ? 'بطاقة مخفية — اكشف قوتها!' : 'Mystery Card — Reveal Power!'}
          </p>
          <span className="mt-2 px-2 py-0.5 rounded-full text-[9px] font-bold bg-purple-500/25 border border-purple-400/40 text-purple-200">
            {lang === 'ar' ? 'اضغط للكشف!' : 'Tap to Reveal'}
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
};

const StatMini: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: number;
  animate?: boolean;
  delay?: number;
}> = ({ icon, label, value, animate, delay = 0 }) => (
  <motion.div
    initial={animate ? { opacity: 0, y: 6 } : false}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.25 }}
    className="rounded-md bg-white/5 px-0.5 py-0.5 flex flex-col items-center"
  >
    <div className="flex items-center gap-0.5">
      {icon}
      <span className="text-[7px] text-slate-400 font-bold">{label}</span>
    </div>
    <span className="font-display text-[10px] font-extrabold text-white leading-tight">{value}</span>
  </motion.div>
);

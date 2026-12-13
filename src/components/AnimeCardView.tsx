import React from 'react';
import { motion } from 'framer-motion';
import { Flame, HelpCircle } from 'lucide-react';
import { RARITY_CONFIG } from '../data/characters';
import { AnimeCard } from '../types/game';
import { CharacterArt } from './CharacterArt';

interface Props {
  card?: AnimeCard;
  faceDown?: boolean;
  selected?: boolean;
  disabled?: boolean;
  compact?: boolean;
  revealBurst?: boolean;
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
  lang = 'ar',
  onClick,
  className = '',
}) => {
  const rarity = card ? RARITY_CONFIG[card.rarity] : RARITY_CONFIG.Epic;
  const powerRating = card?.power ?? 0;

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
          className="pointer-events-none absolute -inset-2 rounded-2xl bg-gradient-to-tr from-purple-500 via-cyan-400 to-amber-400 blur-xl z-20"
        />
      )}

      {/* Selected Neon Ring */}
      {selected && (
        <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500 via-cyan-400 to-amber-400 opacity-85 blur-[4px] z-0" />
      )}

      {/* 3D Flip Container */}
      <motion.div
        animate={{ rotateY: faceDown ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full preserve-3d z-10"
      >
        {/* === FRONT FACE (Revealed Character) === */}
        <div
          className={`app-anime-card-front backface-hidden absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-[#11151d] border-2 ${
            rarity.border
          } ${rarity.glow} flex flex-col`}
        >
          {card ? (
            <>
              {/* Character Portrait Area */}
              <div className="relative flex-1 min-h-0 overflow-hidden">
                <CharacterArt card={card} />
                <div className="app-anime-card-art-overlay absolute inset-0 bg-gradient-to-t from-[#11151d] via-[#11151d]/25 to-black/50" />

                {/* Top Rarity Badge */}
                <div className="absolute top-1.5 inset-x-1.5 flex items-center justify-between gap-1">
                  <span
                    className={`app-anime-card-rarity px-1.5 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase ${rarity.badgeBg} text-white shadow truncate`}
                  >
                    {card.rarity}
                  </span>
                </div>

                {/* Bottom Name + Unified Rating */}
                <div className="absolute bottom-1.5 inset-x-1.5 flex items-end justify-between gap-1.5">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-extrabold text-white leading-tight truncate drop-shadow">
                      {card.name}
                    </p>
                    <p className="text-[9px] text-slate-300/90 truncate">
                      {card.anime}
                    </p>
                  </div>
                  <div className="app-anime-card-power shrink-0 flex items-center gap-0.5 px-1.5 py-0.5 rounded-lg bg-black/80 border border-amber-400/40">
                    <Flame className="w-3 h-3 text-amber-400" />
                    <span className="font-display text-xs font-black text-amber-300">
                      {powerRating}
                    </span>
                    <span className="font-display text-[8px] font-bold text-amber-200/80">/200</span>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </div>

        {/* === BACK FACE (Mysterious Hidden Card) === */}
        <div className="app-anime-card-back backface-hidden rotate-y-180 absolute inset-0 w-full h-full rounded-2xl overflow-hidden bg-gradient-to-br from-[#201d27] via-[#11151d] to-[#211d19] border-2 border-cyan-400/75 shadow-[0_0_26px_rgba(213,176,92,0.24)] flex flex-col items-center justify-center p-3">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer" />
          </div>

          <div className="relative flex items-center justify-center w-16 h-16 rounded-full border-2 border-dashed border-cyan-400/60 bg-purple-950/50 shadow-[0_0_20px_rgba(213,176,92,0.2)]">
            <HelpCircle className="w-8 h-8 text-cyan-300 animate-pulse" />
          </div>

          <p className="app-anime-card-back-title mt-2.5 font-display text-xs font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-300 to-amber-300 uppercase text-center">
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

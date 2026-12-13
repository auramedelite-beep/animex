import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { AnimeUniverse } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';

interface Props {
  open: boolean;
  lang: 'ar' | 'en';
  onSelect: (anime: AnimeUniverse) => void;
  onClose: () => void;
}

const ANIME_OPTIONS: {
  id: AnimeUniverse;
  label: string;
  subAr: string;
  subEn: string;
  gradient: string;
}[] = [
  {
    id: 'Attack on Titan',
    label: 'Attack on Titan',
    subAr: '15 شخصية',
    subEn: '15 Characters',
    gradient: 'from-emerald-600/25 to-slate-900/60 border-emerald-400/40',
  },
  {
    id: 'Bleach',
    label: 'Bleach',
    subAr: '31 شخصية',
    subEn: '31 Characters',
    gradient: 'from-purple-600/25 to-slate-900/60 border-purple-400/40',
  },
  {
    id: 'Dragon Ball',
    label: 'Dragon Ball',
    subAr: '31 شخصية',
    subEn: '31 Characters',
    gradient: 'from-amber-500/25 to-slate-900/60 border-amber-400/40',
  },
  {
    id: 'Naruto',
    label: 'Naruto',
    subAr: '36 شخصية',
    subEn: '36 Characters',
    gradient: 'from-orange-500/25 to-slate-900/60 border-orange-400/40',
  },
  {
    id: 'One Piece',
    label: 'One Piece',
    subAr: '37 شخصية',
    subEn: '37 Characters',
    gradient: 'from-sky-500/25 to-slate-900/60 border-sky-400/40',
  },
  {
    id: 'Solo Leveling',
    label: 'Solo Leveling',
    subAr: '34 شخصية',
    subEn: '34 Characters',
    gradient: 'from-violet-600/25 to-slate-950/60 border-violet-400/45',
  },
  {
    id: 'Hunter x Hunter',
    label: 'Hunter x Hunter',
    subAr: '23 شخصية',
    subEn: '23 Characters',
    gradient: 'from-emerald-500/25 to-slate-950/60 border-emerald-400/45',
  },
  {
    id: 'Black Clover',
    label: 'Black Clover',
    subAr: '30 شخصية',
    subEn: '30 Characters',
    gradient: 'from-lime-500/25 to-slate-950/60 border-lime-400/45',
  },
  {
    id: 'Demon Slayer',
    label: 'Demon Slayer',
    subAr: '20 شخصية',
    subEn: '20 Characters',
    gradient: 'from-rose-500/25 to-slate-950/60 border-rose-400/45',
  },
];

export const AnimePickerModal: React.FC<Props> = ({ open, lang, onSelect, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#11151d] border border-white/15 p-4 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <h2 className="text-sm font-black text-white">
                  {lang === 'ar' ? 'اختر عالم الأنمي للمواجهة' : 'Choose Anime Universe'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {ANIME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playLockIn();
                    triggerHaptic('medium');
                    onSelect(opt.id);
                  }}
                  className={`w-full rounded-2xl bg-gradient-to-r ${opt.gradient} border p-3 flex items-center justify-between text-start active:scale-95 transition`}
                >
                  <div>
                    <p className="text-sm font-extrabold text-white flex items-center gap-1.5">
                      {opt.label}
                    </p>
                    <p className="text-[11px] text-slate-300 mt-0.5">
                      {lang === 'ar' ? opt.subAr : opt.subEn}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-cyan-300">
                    {lang === 'ar' ? 'اختيار' : 'Select'}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

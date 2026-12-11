import React from 'react';
import { motion } from 'framer-motion';
import { Home, Trophy, User } from 'lucide-react';
import { ScreenType } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';

interface Props {
  active: ScreenType;
  lang: 'ar' | 'en';
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<Props> = ({ active, lang, onNavigate }) => {
  const items: { id: ScreenType; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'menu', labelAr: 'الرئيسية', labelEn: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'history', labelAr: 'التصنيف', labelEn: 'Rank', icon: <Trophy className="w-5 h-5" /> },
    { id: 'profile', labelAr: 'حسابي', labelEn: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-0 z-30 px-4">
      <nav className="pointer-events-auto max-w-[360px] mx-auto rounded-3xl bg-white/[0.06] backdrop-blur-2xl backdrop-saturate-150 border border-white/25 shadow-[0_12px_40px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.28)] p-1.5">
        <div className="grid grid-cols-3 gap-1">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (active !== item.id) {
                    soundEngine.playTap();
                    triggerHaptic('light');
                    onNavigate(item.id);
                  }
                }}
                className={`relative flex flex-col items-center justify-center py-2 rounded-2xl transition-colors active:scale-95 ${
                  isActive ? 'text-cyan-300' : 'text-slate-200/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="floating-nav-pill"
                    transition={{ type: 'spring', stiffness: 520, damping: 34 }}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-b from-cyan-400/25 to-purple-500/20 border border-cyan-300/40 shadow-[0_0_20px_rgba(34,211,238,0.24)]"
                  />
                )}
                <motion.div
                  animate={{ scale: isActive ? 1.08 : 1, y: isActive ? -1 : 0 }}
                  transition={{ duration: 0.14 }}
                  className="relative z-10"
                >
                  {item.icon}
                </motion.div>
                <span className="relative z-10 text-[10px] font-bold mt-0.5">
                  {lang === 'ar' ? item.labelAr : item.labelEn}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

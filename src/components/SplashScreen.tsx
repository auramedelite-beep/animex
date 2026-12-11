import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

export const SplashScreen: React.FC<Props> = ({ onComplete }) => {
  useEffect(() => {
    const t = window.setTimeout(onComplete, 1800);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col items-center justify-center px-6 relative overflow-hidden">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex flex-col items-center text-center"
      >
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 p-[2px] shadow-[0_0_40px_rgba(213,176,92,0.2)]">
          <div className="w-full h-full rounded-3xl bg-[#0b0d12] flex items-center justify-center">
            <Zap className="w-12 h-12 text-cyan-300" />
          </div>
        </div>

        <h1 className="mt-6 font-display text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-400 to-amber-300">
          ANIME CLASH
        </h1>
        <p className="mt-1 font-display text-xs tracking-[0.3em] text-purple-300 uppercase">
          HIDDEN POWER
        </p>

        <div className="mt-10 w-48 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-amber-500"
          />
        </div>
      </motion.div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Home, RotateCcw, Sparkles, Trophy, XCircle } from 'lucide-react';
import { RoundResolution } from '../types/game';
import { soundEngine } from '../utils/sound';

interface Props {
  lang: 'ar' | 'en';
  playerScore: number;
  opponentScore: number;
  opponentName: string;
  xpEarned: number;
  rankDelta: number;
  newlyUnlockedAchievements: string[];
  history: RoundResolution[];
  onRematch: () => void;
  onMainMenu: () => void;
}

export const ResultsScreen: React.FC<Props> = ({
  lang,
  playerScore,
  opponentScore,
  opponentName,
  xpEarned,
  rankDelta,
  newlyUnlockedAchievements,
  history,
  onRematch,
  onMainMenu,
}) => {
  const isWin = playerScore > opponentScore;
  const isDraw = playerScore === opponentScore;

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col justify-between p-5 pt-safe pb-safe">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center pt-6 space-y-3"
      >
        <div
          className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center shadow-2xl ${
            isWin
              ? 'bg-gradient-to-br from-amber-400 to-orange-600 shadow-amber-500/40'
              : isDraw
              ? 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-cyan-500/30'
              : 'bg-gradient-to-br from-rose-600 to-slate-800 shadow-rose-500/30'
          }`}
        >
          {isWin ? (
            <Trophy className="w-10 h-10 text-white" />
          ) : isDraw ? (
            <Sparkles className="w-10 h-10 text-white" />
          ) : (
            <XCircle className="w-10 h-10 text-white" />
          )}
        </div>

        <h1
          className={`font-display text-3xl font-black tracking-wide ${
            isWin ? 'text-amber-300' : isDraw ? 'text-cyan-300' : 'text-rose-400'
          }`}
        >
          {isWin
            ? lang === 'ar'
              ? 'VICTORY — انتصار!'
              : 'VICTORY!'
            : isDraw
            ? lang === 'ar'
              ? 'DRAW — تعادل!'
              : 'DRAW!'
            : lang === 'ar'
            ? 'DEFEAT — هزيمة'
            : 'DEFEAT'}
        </h1>

        <p className="text-sm text-slate-300">
          {lang === 'ar' ? `ضد ${opponentName}` : `vs ${opponentName}`}
        </p>

        <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-2xl bg-white/5 border border-white/10 font-display text-2xl font-black">
          <span className="text-cyan-300">{playerScore}</span>
          <span className="text-slate-500 text-sm">-</span>
          <span className="text-rose-300">{opponentScore}</span>
        </div>
      </motion.div>

      {/* Rewards & Round Summary */}
      <div className="space-y-3 my-4">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[#0e1228] border border-purple-500/30 p-3 text-center">
            <p className="text-[10px] text-slate-400">XP</p>
            <p className="font-display text-lg font-black text-purple-300">+{xpEarned}</p>
          </div>
          <div className="rounded-2xl bg-[#0e1228] border border-cyan-500/30 p-3 text-center">
            <p className="text-[10px] text-slate-400">Rank RP</p>
            <p
              className={`font-display text-lg font-black ${
                rankDelta >= 0 ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              {rankDelta >= 0 ? `+${rankDelta}` : rankDelta}
            </p>
          </div>
        </div>

        {newlyUnlockedAchievements.length > 0 && (
          <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-3 text-center">
            <p className="text-xs font-extrabold text-emerald-300">
              🏅 {lang === 'ar' ? 'إنجاز جديد مفتوح!' : 'New Achievement Unlocked!'}
            </p>
          </div>
        )}

        {/* Round-by-round mini log */}
        <div className="rounded-2xl bg-[#0e1228] border border-white/10 p-3 space-y-1.5 max-h-40 overflow-y-auto">
          <p className="text-[11px] font-bold text-slate-400 mb-1">
            {lang === 'ar' ? 'ملخص الجولات' : 'Round Summary'}
          </p>
          {history.map((h) => (
            <div
              key={h.roundNumber}
              className="flex items-center justify-between text-xs py-1 border-b border-white/5 last:border-none"
            >
              <span className="text-slate-400">R{h.roundNumber}</span>
              <span className="text-white font-bold truncate max-w-[110px]">
                {h.playerCard.name}
              </span>
              <span className="font-display font-bold text-cyan-300">
                {h.playerBreakdown.totalScore}
              </span>
              <span className="text-slate-500">vs</span>
              <span className="font-display font-bold text-rose-300">
                {h.opponentBreakdown.totalScore}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => {
            soundEngine.playTap();
            onMainMenu();
          }}
          className="px-5 py-3.5 rounded-2xl bg-white/10 font-bold text-sm text-white flex items-center justify-center gap-2 active:scale-95"
        >
          <Home className="w-4 h-4" />
          {lang === 'ar' ? 'القائمة' : 'Menu'}
        </button>
        <button
          type="button"
          onClick={() => {
            soundEngine.playLockIn();
            onRematch();
          }}
          className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-black text-sm text-white flex items-center justify-center gap-2 shadow-lg active:scale-95"
        >
          <RotateCcw className="w-4 h-4" />
          {lang === 'ar' ? 'العب مجدداً' : 'Play Again'}
        </button>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Flag, Home, RotateCcw, Share2, Sparkles, Trophy, XCircle } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { MatchOutcome, RoundResolution } from '../types/game';
import { soundEngine } from '../utils/sound';
import { createResultImage } from '../utils/resultImage';

interface Props {
  lang: 'ar' | 'en';
  playerScore: number;
  opponentScore: number;
  outcome?: MatchOutcome;
  opponentName: string;
  xpEarned: number;
  rankDelta: number;
  newlyUnlockedAchievements: string[];
  history: RoundResolution[];
  isPvP?: boolean;
  matchId?: string | null;
  finishReason?: string | null;
  rematchPending?: boolean;
  opponentRematchRequested?: boolean;
  rematchError?: string | null;
  onRematch: () => void;
  onMainMenu: () => void;
  onReportMatch?: (reason: 'cheating' | 'match_collusion' | 'invalid_result' | 'abusive_behavior') => Promise<void>;
}

export const ResultsScreen: React.FC<Props> = ({
  lang,
  playerScore,
  opponentScore,
  outcome,
  opponentName,
  xpEarned,
  rankDelta,
  newlyUnlockedAchievements,
  history,
  isPvP = false,
  matchId,
  finishReason,
  rematchPending = false,
  opponentRematchRequested = false,
  rematchError,
  onRematch,
  onMainMenu,
  onReportMatch,
}) => {
  const isWin = outcome ? outcome === 'win' : playerScore > opponentScore;
  const isDraw = outcome ? outcome === 'draw' : playerScore === opponentScore;
  const [shareMessage, setShareMessage] = useState<string | null>(null);
  const [sharing, setSharing] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportMessage, setReportMessage] = useState<string | null>(null);
  const [reporting, setReporting] = useState(false);

  const submitReport = async (reason: 'cheating' | 'match_collusion' | 'invalid_result' | 'abusive_behavior') => {
    if (!matchId || !onReportMatch) return;
    setReporting(true);
    setReportMessage(null);
    try {
      await onReportMatch(reason);
      setReportMessage(lang === 'ar' ? 'تم إرسال البلاغ للمراجعة.' : 'The report was submitted for review.');
      setReportOpen(false);
    } catch (error) {
      setReportMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setReporting(false);
    }
  };

  const resultText = [
    'ANIME CLASH',
    isWin ? (lang === 'ar' ? 'انتصار' : 'Victory') : isDraw ? (lang === 'ar' ? 'تعادل' : 'Draw') : (lang === 'ar' ? 'هزيمة' : 'Defeat'),
    `${playerScore} - ${opponentScore} ${lang === 'ar' ? `ضد ${opponentName}` : `vs ${opponentName}`}`,
    ...history.map((round) =>
      `${lang === 'ar' ? 'الجولة' : 'Round'} ${round.roundNumber}: ${round.playerCard.name} ${round.playerBreakdown.powerRating} - ${round.opponentCard.name} ${round.opponentBreakdown.powerRating}`
    ),
  ].join('\n');

  const handleShare = async () => {
    setShareMessage(null);
    setSharing(true);
    try {
      const image = await createResultImage({
        lang,
        isWin,
        isDraw,
        playerScore,
        opponentScore,
        opponentName,
        history,
      });
      const fileName = `anime-clash-result-${Date.now()}.png`;

      if (Capacitor.isNativePlatform()) {
        const base64 = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            if (typeof reader.result !== 'string') {
              reject(new Error('Could not prepare the result image for sharing.'));
              return;
            }
            resolve(reader.result.slice(reader.result.indexOf(',') + 1));
          };
          reader.onerror = () => reject(new Error('Could not read the result image.'));
          reader.readAsDataURL(image);
        });
        const savedImage = await Filesystem.writeFile({
          path: fileName,
          data: base64,
          directory: Directory.Cache,
        });
        await Share.share({
          title: 'ANIME CLASH',
          text: resultText,
          files: [savedImage.uri],
          dialogTitle: lang === 'ar' ? 'مشاركة نتيجة المباراة' : 'Share match result',
        });
      } else {
        const file = new File([image], fileName, { type: 'image/png' });
        if (
          typeof navigator.share === 'function' &&
          typeof navigator.canShare === 'function' &&
          navigator.canShare({ files: [file] })
        ) {
          await navigator.share({ title: 'ANIME CLASH', text: resultText, files: [file] });
        } else {
          const imageUrl = URL.createObjectURL(image);
          const downloadLink = document.createElement('a');
          downloadLink.href = imageUrl;
          downloadLink.download = fileName;
          downloadLink.click();
          window.setTimeout(() => URL.revokeObjectURL(imageUrl), 60_000);
          setShareMessage(
            lang === 'ar'
              ? 'تم تنزيل صورة النتيجة. يمكنك مشاركتها من التنزيلات.'
              : 'The result image was downloaded. You can share it from your downloads.'
          );
        }
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setShareMessage(error instanceof Error ? error.message : String(error));
    } finally {
      setSharing(false);
    }
  };

  const finishMessage =
    finishReason === 'disconnect_forfeit'
      ? isWin
        ? lang === 'ar' ? 'فزت لأن خصمك لم يعد قبل انتهاء مهلة إعادة الاتصال.' : 'You won because your opponent did not reconnect in time.'
        : lang === 'ar' ? 'خسرت لأنك لم تعد قبل انتهاء مهلة إعادة الاتصال.' : 'You forfeited because you did not reconnect in time.'
      : finishReason === 'double_disconnect'
      ? lang === 'ar' ? 'انتهت المباراة بالتعادل بعد انقطاع اتصال اللاعبين.' : 'The match was drawn after both players disconnected.'
      : null;

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col justify-between p-5 pt-safe pb-safe">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center pt-6 space-y-3"
      >
        <div
          className={`app-result-outcome-icon w-20 h-20 mx-auto rounded-3xl flex items-center justify-center shadow-2xl ${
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
        {finishMessage && (
          <p role="status" className="mx-auto max-w-sm rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            {finishMessage}
          </p>
        )}

        <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-2xl bg-white/5 border border-white/10 font-display text-2xl font-black">
          <span className="text-cyan-300">{playerScore}</span>
          <span className="text-slate-500 text-sm">-</span>
          <span className="text-rose-300">{opponentScore}</span>
        </div>
      </motion.div>

      {/* Rewards & Round Summary */}
      <div className="space-y-3 my-4">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[#11151d] border border-purple-500/30 p-3 text-center">
            <p className="text-[10px] text-slate-400">XP</p>
            <p className="font-display text-lg font-black text-purple-300">+{xpEarned}</p>
          </div>
          <div className="rounded-2xl bg-[#11151d] border border-cyan-500/30 p-3 text-center">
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
        {isPvP && rematchPending && (
          <div className="rounded-2xl bg-cyan-500/10 border border-cyan-400/30 p-3 text-center text-xs text-cyan-200">
            {opponentRematchRequested
              ? lang === 'ar' ? 'وافق اللاعبان — جارٍ تجهيز المباراة الجديدة.' : 'Both players agreed. Preparing the rematch.'
              : lang === 'ar' ? 'تم إرسال طلب الإعادة. بانتظار موافقة صديقك...' : 'Rematch requested. Waiting for your friend...'}
          </div>
        )}
        {rematchError && (
          <div className="rounded-2xl bg-rose-500/10 border border-rose-400/30 p-3 text-center text-xs text-rose-200">
            {rematchError}
          </div>
        )}

        <p className="text-[10px] leading-relaxed text-slate-400">
          {lang === 'ar'
            ? 'لكل شخصية تقييم قوة موحد من 10 إلى 200. تُحسم الجولة لصاحب التقييم الأعلى؛ القدرات الخاصة للعرض ولا تغيّر النتيجة.'
            : 'Each character has one power rating from 10 to 200. The higher rating wins the round; special abilities are descriptive and do not alter the score.'}
        </p>

        <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3 space-y-2 max-h-64 overflow-y-auto">
          <p className="text-[11px] font-bold text-slate-400 mb-1">
            {lang === 'ar' ? 'ملخص الجولات' : 'Round Summary'}
          </p>
          {history.map((h) => (
            <details key={h.roundNumber} className="rounded-xl border border-white/5 bg-black/20 p-2">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-2 text-xs">
                <span className="text-slate-400">R{h.roundNumber}</span>
                <span className="font-bold text-white truncate">{h.playerCard.name}</span>
                <span className="font-display font-bold text-cyan-300">{h.playerBreakdown.powerRating}</span>
                <span className="text-slate-500">vs</span>
                <span className="font-display font-bold text-rose-300">{h.opponentBreakdown.powerRating}</span>
              </summary>
              <div className="mt-2 space-y-2 border-t border-white/10 pt-2 text-[10px]">
                {([
                  { name: h.playerCard.name, card: h.playerCard, breakdown: h.playerBreakdown, choice: h.playerChoice },
                  { name: h.opponentCard.name, card: h.opponentCard, breakdown: h.opponentBreakdown, choice: h.opponentChoice },
                ]).map((side) => (
                  <div key={side.card.id} className="rounded-lg bg-white/5 p-2">
                    <div className="flex justify-between gap-2 font-bold text-white">
                      <span className="truncate">{side.name}</span>
                      <span className="text-cyan-200">
                        {side.choice === 'hidden' ? lang === 'ar' ? 'مخفية' : 'Hidden' : lang === 'ar' ? 'مكشوفة' : 'Visible'}
                      </span>
                    </div>
                    <p className="mt-1 text-slate-300">
                      {lang === 'ar' ? 'تقييم القوة' : 'Power rating'}{' '}
                      <b className="text-white">{side.breakdown.powerRating}/200</b>
                    </p>
                    <p className="mt-1 font-semibold text-purple-200">
                      {side.card.specialAbility.name}: {lang === 'ar' ? side.card.specialAbility.descriptionAr : side.card.specialAbility.description}
                    </p>
                  </div>
                ))}
                <p className={`text-center font-bold ${h.winner === 'player' ? 'text-emerald-300' : h.winner === 'opponent' ? 'text-rose-300' : 'text-amber-300'}`}>
                  {h.winner === 'player'
                    ? lang === 'ar' ? 'فزت بهذه الجولة' : 'You won this round'
                    : h.winner === 'opponent'
                    ? lang === 'ar' ? 'خسرْت هذه الجولة' : 'You lost this round'
                    : lang === 'ar' ? 'تعادل' : 'Round drawn'}
                </p>
              </div>
            </details>
          ))}
        </div>
        <button
          type="button"
          onClick={() => void handleShare()}
          disabled={sharing}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-3 py-2.5 text-xs font-bold text-cyan-200 disabled:opacity-60"
        >
          <Share2 className="h-4 w-4" />
          {sharing
            ? lang === 'ar' ? 'جارٍ تجهيز لقطة النتيجة...' : 'Preparing result image...'
            : lang === 'ar' ? 'مشاركة النتيجة' : 'Share result'}
        </button>
        {shareMessage && <p role="status" className="text-center text-[10px] text-slate-300">{shareMessage}</p>}
        {isPvP && matchId && onReportMatch && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => setReportOpen((open) => !open)}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2.5 text-xs font-bold text-rose-200"
            >
              <Flag className="h-4 w-4" />
              {lang === 'ar' ? 'الإبلاغ عن المباراة' : 'Report match'}
            </button>
            {reportOpen && (
              <div className="grid grid-cols-2 gap-2">
                {([
                  ['cheating', lang === 'ar' ? 'غش' : 'Cheating'],
                  ['match_collusion', lang === 'ar' ? 'تواطؤ' : 'Collusion'],
                  ['invalid_result', lang === 'ar' ? 'نتيجة غير صالحة' : 'Invalid result'],
                  ['abusive_behavior', lang === 'ar' ? 'سلوك مسيء' : 'Abusive behavior'],
                ] as const).map(([reason, label]) => (
                  <button
                    key={reason}
                    type="button"
                    disabled={reporting}
                    onClick={() => void submitReport(reason)}
                    className="rounded-xl border border-white/10 bg-white/5 px-2 py-2 text-[10px] font-bold text-slate-200 disabled:opacity-50"
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            {reportMessage && (
              <p role="status" className="text-center text-[10px] text-slate-300">{reportMessage}</p>
            )}
          </div>
        )}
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
          disabled={isPvP && rematchPending}
          className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-black text-sm text-white flex items-center justify-center gap-2 shadow-lg active:scale-95 disabled:opacity-50"
        >
          <RotateCcw className="w-4 h-4" />
          {isPvP && rematchPending
            ? lang === 'ar' ? 'بانتظار الموافقة...' : 'Waiting for approval...'
            : lang === 'ar' ? 'العب مجدداً' : 'Play Again'}
        </button>
      </div>
    </div>
  );
};

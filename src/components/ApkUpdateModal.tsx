import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Sparkles, X } from 'lucide-react';
import { AndroidUpdate } from '../lib/appUpdates';

interface Props {
  open: boolean;
  lang: 'ar' | 'en';
  update: AndroidUpdate;
  installing: boolean;
  progress: number;
  error: string | null;
  onUpdate: () => void;
  onLater: () => void;
}

export const ApkUpdateModal: React.FC<Props> = ({
  open,
  lang,
  update,
  installing,
  progress,
  error,
  onUpdate,
  onLater,
}) => {
  const notes = update.releaseNotes
    ? (lang === 'ar' ? update.releaseNotes.ar : update.releaseNotes.en)
    : lang === 'ar'
    ? ['تحسينات عامة للأداء والاستقرار.', 'إصلاحات لمزامنة المباريات وتحديثات التطبيق.']
    : ['General performance and stability improvements.', 'Match synchronization and update fixes.'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="apk-update-title"
            initial={{ opacity: 0, y: 42, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="app-update-modal relative w-full max-w-sm overflow-hidden rounded-[28px] border border-cyan-300/30 bg-gradient-to-b from-white/15 via-[#151a25]/95 to-[#080b12]/95 p-5 shadow-[0_24px_90px_rgba(34,211,238,0.22)] backdrop-blur-2xl"
          >
            <div className="absolute -start-10 -top-16 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl" />
            <div className="absolute -end-12 top-20 h-32 w-32 rounded-full bg-purple-500/20 blur-3xl" />

            <button
              type="button"
              onClick={onLater}
              disabled={installing}
              aria-label={lang === 'ar' ? 'لاحقًا' : 'Later'}
              className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/20 text-slate-300 disabled:opacity-40"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-300/40 bg-gradient-to-br from-cyan-400/30 to-purple-600/30 shadow-[0_0_35px_rgba(34,211,238,0.25)]">
                {installing ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
                  >
                    <Download className="h-7 w-7 text-cyan-200" />
                  </motion.div>
                ) : (
                  <Sparkles className="h-7 w-7 text-cyan-200" />
                )}
              </div>

              <p className="mt-4 text-center text-[10px] font-black uppercase tracking-[0.24em] text-cyan-300">
                {lang === 'ar' ? 'تحديث جديد متوفر' : 'New Update Available'}
              </p>
              <h2 id="apk-update-title" className="mt-1 text-center font-display text-xl font-black text-white">
                ANIME CLASH v{update.versionName}
              </h2>

              <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-black/20 p-3">
                {notes.map((note) => (
                  <div key={note} className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-200">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    <span>{note}</span>
                  </div>
                ))}
              </div>

              {installing && (
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-cyan-200">
                      {lang === 'ar' ? 'جارٍ تنزيل التحديث الخرافي...' : 'Downloading the update...'}
                    </span>
                    <span className="font-display text-white">{progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full border border-cyan-300/20 bg-black/40">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.65)]"
                      animate={{ width: `${progress}%` }}
                      transition={{ type: 'spring', stiffness: 130, damping: 20 }}
                    />
                  </div>
                </div>
              )}

              {error && (
                <p role="alert" className="mt-3 rounded-xl border border-rose-400/30 bg-rose-500/10 p-2.5 text-center text-[10px] text-rose-200">
                  {error}
                </p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onLater}
                  disabled={installing}
                  className="rounded-2xl border border-white/10 bg-white/5 py-3 text-xs font-black text-slate-300 disabled:opacity-40"
                >
                  {lang === 'ar' ? 'لاحقًا' : 'Later'}
                </button>
                <button
                  type="button"
                  onClick={onUpdate}
                  disabled={installing}
                  className="app-update-action relative overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 py-3 text-xs font-black text-white shadow-[0_12px_30px_rgba(79,70,229,0.35)] disabled:opacity-70"
                >
                  {installing ? (
                    <span>{progress}%</span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <Download className="h-4 w-4" />
                      {lang === 'ar' ? 'تحديث الآن' : 'Update Now'}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

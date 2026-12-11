import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, User } from 'lucide-react';
import { isSupabaseConfigured, signInWithGoogle } from '../lib/supabase';

interface Props {
  lang: 'ar' | 'en';
  onPlayAsGuest: (customName?: string) => void;
  authCallbackError?: string | null;
  onClearAuthCallbackError?: () => void;
}

export const AuthScreen: React.FC<Props> = ({
  lang,
  onPlayAsGuest,
  authCallbackError,
  onClearAuthCallbackError,
}) => {
  const [guestName, setGuestName] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    setErrorMsg(null);
    onClearAuthCallbackError?.();
    try {
      const { error } = await signInWithGoogle();
      if (error) setErrorMsg(error);
    } catch (error) {
      setErrorMsg(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto flex flex-col justify-between px-5 py-8 pt-safe pb-safe">
      <div className="pt-6 text-center">
        <motion.div
          initial={{ y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/35 text-xs font-bold text-purple-200 mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
          {lang === 'ar' ? 'بطاقات الأنمي التكتيكية' : 'Tactical Anime Card Arena'}
        </motion.div>

        <h1 className="font-display text-3xl font-black tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-purple-400 to-rose-400">
          ANIME CLASH
        </h1>
        <p className="font-display text-xs tracking-[0.28em] text-slate-300 mt-1">
          HIDDEN POWER
        </p>
        <p className="mt-4 text-sm text-slate-300 leading-relaxed">
          {lang === 'ar'
            ? 'اختر بين البطاقة المكشوفة أو المخفية في 20 ثانية، وافتح قوة شخصيات الأنمي في مواجهات مثيرة!'
            : 'Pick between Visible or Hidden cards in 20 seconds and unleash anime abilities!'}
        </p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="rounded-3xl bg-[#11151d]/90 border border-white/10 p-5 space-y-4 shadow-2xl"
      >
        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full py-3.5 px-4 rounded-2xl bg-white text-slate-900 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          {loading
            ? lang === 'ar'
              ? 'جاري الاتصال...'
              : 'Connecting...'
            : lang === 'ar'
            ? 'تسجيل الدخول عبر Google'
            : 'Sign in with Google'}
        </button>

        {(errorMsg || authCallbackError) && (
          <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-400/30 rounded-xl p-2.5 text-center">
            {errorMsg || authCallbackError}
          </p>
        )}

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <div className="flex-1 h-px bg-white/10" />
          <span>{lang === 'ar' ? 'أو' : 'OR'}</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        <div className="space-y-2">
          <input
            type="text"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            maxLength={18}
            placeholder={lang === 'ar' ? 'اسم المقاتل (اختياري)...' : 'Fighter Name (optional)...'}
            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400"
          />
          <button
            type="button"
            onClick={() => onPlayAsGuest(guestName.trim() || undefined)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 active:scale-95 transition"
          >
            <User className="w-4 h-4" />
            {lang === 'ar' ? 'دخول سريع (حفظ محلي)' : 'Quick Play (Local Save)'}
          </button>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>
            {isSupabaseConfigured
              ? lang === 'ar'
                ? 'خادم Supabase متصل ومستعد'
                : 'Supabase Cloud Connected'
              : lang === 'ar'
              ? 'وضع الأوفلاين/التجربة المحلي نشط'
              : 'Offline/Local Save Mode Active'}
          </span>
        </div>
      </motion.div>

      <p className="text-center text-[11px] text-slate-500">
        PWA Ready • Mobile-First 9:16 • v1.0
      </p>
    </div>
  );
};

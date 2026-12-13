import React from 'react';
import { ArrowRight, Bot, Crown, Flame, Shield, Skull, Users, Zap } from 'lucide-react';
import { GameMode } from '../types/game';
import { soundEngine } from '../utils/sound';

interface Props {
  lang: 'ar' | 'en';
  onSelectMode: (mode: GameMode) => void;
  onOpenLobby: () => void;
  onBack: () => void;
}

export const ModeSelectScreen: React.FC<Props> = ({
  lang,
  onSelectMode,
  onOpenLobby,
  onBack,
}) => {
  const aiModes: {
    mode: GameMode;
    titleAr: string;
    titleEn: string;
    descAr: string;
    descEn: string;
    badge: string;
    color: string;
    icon: React.ReactNode;
  }[] = [
    {
      mode: 'ai_easy',
      titleAr: 'الذكاء الاصطناعي — سهل',
      titleEn: 'AI — Easy',
      descAr: 'مناسب للتدريب وفهم قدرات الشخصيات.',
      descEn: 'Great for learning card abilities.',
      badge: 'EASY',
      color: 'border-emerald-500/40',
      icon: <Shield className="w-5 h-5 text-emerald-400" />,
    },
    {
      mode: 'ai_normal',
      titleAr: 'الذكاء الاصطناعي — عادي',
      titleEn: 'AI — Normal',
      descAr: 'يحلل قيمة البطاقة المكشوفة والمعدّلات.',
      descEn: 'Evaluates visible cards & modifiers.',
      badge: 'NORMAL',
      color: 'border-sky-500/40',
      icon: <Bot className="w-5 h-5 text-sky-400" />,
    },
    {
      mode: 'ai_hard',
      titleAr: 'الذكاء الاصطناعي — صعب',
      titleEn: 'AI — Hard',
      descAr: 'يقرأ بطاقتك المكشوفة ويحسب التفوق العنصري.',
      descEn: 'Counters your visible card & element.',
      badge: 'HARD',
      color: 'border-purple-500/45',
      icon: <Flame className="w-5 h-5 text-purple-400" />,
    },
    {
      mode: 'ai_expert',
      titleAr: 'الذكاء الاصطناعي — خبير',
      titleEn: 'AI — Expert',
      descAr: 'تحليل احتمالات متقدم ومخاطرة ذكية!',
      descEn: 'Advanced probability & risk-taking!',
      badge: 'EXPERT',
      color: 'border-rose-500/50',
      icon: <Skull className="w-5 h-5 text-rose-400" />,
    },
  ];

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-safe space-y-4">
      <header className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-95"
        >
          <ArrowRight className={`w-5 h-5 ${lang === 'en' ? 'rotate-180' : ''}`} />
        </button>
        <div>
          <h1 className="text-lg font-black text-white">
            {lang === 'ar' ? 'اختر نمط اللعب' : 'Select Game Mode'}
          </h1>
          <p className="text-xs text-slate-400">
            {lang === 'ar' ? 'تحدَّ الذكاء الاصطناعي أو أصدقاءك' : 'Challenge AI or Friends'}
          </p>
        </div>
      </header>

      {/* Online & Ranked */}
      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => {
            soundEngine.playLockIn();
            onOpenLobby();
          }}
          className="w-full rounded-2xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-400/50 p-4 flex items-center justify-between active:scale-95 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-purple-500/25 flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-300" />
            </div>
            <div className="text-start">
              <p className="text-sm font-black text-white">
                {lang === 'ar' ? 'اللعب مع صديق (Online)' : 'Play vs Friend (Online)'}
              </p>
              <p className="text-xs text-slate-300">
                {lang === 'ar' ? 'أنشئ غرفة خاصة أو أدخل رمز الغرفة' : 'Create or Join via Room Code'}
              </p>
            </div>
          </div>
          <Zap className="w-5 h-5 text-cyan-300" />
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playLockIn();
            onSelectMode('ranked');
          }}
          className="w-full rounded-2xl bg-gradient-to-r from-amber-500/20 to-rose-600/20 border border-amber-400/45 p-4 flex items-center justify-between active:scale-95 transition"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <Crown className="w-6 h-6 text-amber-300" />
            </div>
            <div className="text-start">
              <p className="text-sm font-black text-white">
                {lang === 'ar' ? 'تصنيف ضد الذكاء الاصطناعي' : 'Ranked vs AI'}
              </p>
              <p className="text-xs text-slate-300">
                {lang === 'ar'
                  ? 'اربح RP؛ مباريات الموسم تحتسب في Friend vs Friend فقط'
                  : 'Earn RP; seasonal ranking counts Friend vs Friend matches only'}
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 text-amber-300 text-[10px] font-black">
            RANKED
          </span>
        </button>
      </div>

      {/* AI Difficulties */}
      <div className="pt-2 space-y-2.5">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {lang === 'ar' ? 'مستويات الذكاء الاصطناعي' : 'AI Difficulties'}
        </p>
        {aiModes.map((item) => (
          <button
            key={item.mode}
            type="button"
            onClick={() => {
              soundEngine.playLockIn();
              onSelectMode(item.mode);
            }}
            className={`w-full rounded-2xl bg-[#11151d] border ${item.color} p-3.5 flex items-center justify-between active:scale-95 transition`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                {item.icon}
              </div>
              <div className="text-start">
                <p className="text-sm font-extrabold text-white">
                  {lang === 'ar' ? item.titleAr : item.titleEn}
                </p>
                <p className="text-[11px] text-slate-400">
                  {lang === 'ar' ? item.descAr : item.descEn}
                </p>
              </div>
            </div>
            <span className="font-display text-[10px] font-black px-2 py-1 rounded-lg bg-white/5 text-slate-200">
              {item.badge}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

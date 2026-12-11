import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  ChevronLeft,
  Copyright,
  Globe,
  HelpCircle,
  LogOut,
  Music,
  ShieldCheck,
  Smartphone,
  Volume2,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { GameSettings, PlayerProfile } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { MUSIC_TRACKS, soundEngine } from '../utils/sound';

interface Props {
  profile: PlayerProfile;
  settings: GameSettings;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onSignOut: () => void;
}

type InfoSectionKey = 'how_to_play' | 'rules' | 'privacy' | 'copyright';

export const ProfileScreen: React.FC<Props> = ({
  profile,
  settings,
  onUpdateSettings,
  onSignOut,
}) => {
  const lang = settings.lang;
  const totalGames = profile.wins + profile.losses + profile.draws;
  const winRate = totalGames > 0 ? Math.round((profile.wins / totalGames) * 100) : 0;
  const [activeInfo, setActiveInfo] = useState<InfoSectionKey | null>(null);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const infoSections: {
    key: InfoSectionKey;
    titleAr: string;
    titleEn: string;
    icon: React.ReactNode;
    pointsAr: string[];
    pointsEn: string[];
  }[] = [
    {
      key: 'how_to_play',
      titleAr: 'كيفية اللعب',
      titleEn: 'How to Play',
      icon: <HelpCircle className="w-4 h-4 text-cyan-300" />,
      pointsAr: [
        '1. اختر نمط اللعب (ضد الذكاء الاصطناعي أو تحدي صديق) ثم حدد عالم الأنمي أو اختر "عشوائي".',
        '2. في كل جولة تظهر أمامك بطاقتان: بطاقة مكشوفة واضحة الإحصائيات، وبطاقة مخفية غامضة.',
        '3. لديك 20 ثانية لاختيار إحدى البطاقتين. إذا اخترت المخفية، تُكشف بحركة 3D وتُقارن مباشرة مع البطاقة الظاهرة.',
        '4. الفائز بالجولة هو صاحب أعلى "قوة إجمالية" (مجموع Power + Speed + Intelligence + Durability + Energy).',
      ],
      pointsEn: [
        '1. Choose a game mode (VS AI or VS Friend) and pick an Anime universe or Random.',
        '2. Each round presents two cards: a Visible Card and a Mysterious Hidden Card.',
        '3. You have 20 seconds to choose. Picking the Hidden Card triggers a 3D flip reveal and compares it against the Visible Card.',
        '4. The card with the higher Total Power (Power + Speed + Intelligence + Durability + Energy) wins the round.',
      ],
    },
    {
      key: 'rules',
      titleAr: 'قواعد اللعبة',
      titleEn: 'Game Rules',
      icon: <BookOpen className="w-4 h-4 text-purple-300" />,
      pointsAr: [
        '• تتكون مباريات الذكاء الاصطناعي والتصنيف من 10 جولات، ومباريات الأصدقاء من 5 جولات.',
        '• لا تتكرر أي شخصية خلال المباراة الواحدة حتى تنتهي جميع الجولات.',
        '• إذا انتهى عداد الـ 20 ثانية دون اختيار، يتم اختيار البطاقة المكشوفة تلقائياً.',
        '• المقارنة عادلة وتعتمد حصراً على القوة الإجمالية الحقيقية للشخصية دون أي إضافات عشوائية.',
        '• تحصل على نقاط خبرة (XP) ونقاط تصنيف (RP) بعد كل مباراة لرفع مستواك وفتح الإنجازات.',
      ],
      pointsEn: [
        '• AI & Ranked matches consist of 10 rounds; Friend PvP matches consist of 5 rounds.',
        '• Characters do not repeat during the same match until the match ends.',
        '• If the 20-second timer expires, the Visible Card is automatically selected.',
        '• Comparisons are strictly fair and based solely on each character’s canonical Total Power.',
        '• Earn XP and Rank Points (RP) after every match to level up and unlock achievements.',
      ],
    },
    {
      key: 'privacy',
      titleAr: 'الخصوصية والأمان',
      titleEn: 'Privacy & Security',
      icon: <ShieldCheck className="w-4 h-4 text-emerald-300" />,
      pointsAr: [
        '• عند اللعب السريع يتم حفظ تقدمك وإعداداتك محلياً على جهازك فقط.',
        '• عند تسجيل الدخول بحساب Google عبر Supabase Auth، نستخدم الاسم وصورة الحساب فقط لإنشاء ملفك الشخصي وحفظ سجل مبارياتك.',
        '• لا نشارك بياناتك مع أي جهات إعلانية أو أطراف ثالثة.',
        '• يمكنك تسجيل الخروج ومسح جلستك المحلية في أي وقت بضغطة زر.',
      ],
      pointsEn: [
        '• In Quick Play mode, your progress and settings are stored locally on your device only.',
        '• When signing in with Google via Supabase Auth, only your display name and avatar are used for your profile and match history.',
        '• We never sell or share your data with ad networks or third parties.',
        '• You can sign out and clear your local session at any time.',
      ],
    },
    {
      key: 'copyright',
      titleAr: 'حقوق النشر',
      titleEn: 'Copyright',
      icon: <Copyright className="w-4 h-4 text-amber-300" />,
      pointsAr: [
        '© 2026 ANIME CLASH: Hidden Power. جميع الحقوق البرمجية والتصميمية محفوظة.',
        '• جميع شخصيات الأنمي والأسماء والصور مملوكة لأصحابها ومؤلفيها واستوديوهات الإنتاج الأصلية (Attack on Titan, Bleach, Dragon Ball, Naruto, One Piece).',
        '• هذه اللعبة مشروع ترفيهي غير تجاري ومجاني بالكامل لعشاق الأنمي.',
      ],
      pointsEn: [
        '© 2026 ANIME CLASH: Hidden Power. All code and UI design rights reserved.',
        '• All anime characters, names, and artworks belong to their respective original creators, publishers, and studios.',
        '• This game is a 100% free, non-commercial fan tribute project.',
      ],
    },
  ];

  const selectedInfo = infoSections.find((s) => s.key === activeInfo) ?? null;

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-24 space-y-4">
      {/* Profile Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#22202a] to-[#11151d] border border-purple-500/35 p-4 flex items-center gap-3.5">
        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px] shrink-0">
          {profile.avatarUrl && !avatarFailed ? (
            <img
              src={profile.avatarUrl}
              alt={profile.username}
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="w-full h-full rounded-[14px] object-cover bg-[#0b0e13]"
            />
          ) : (
            <div className="w-full h-full rounded-[14px] bg-[#0b0e13] flex items-center justify-center font-display text-lg font-black text-cyan-300">
              L{profile.level}
            </div>
          )}
          <span className="absolute -bottom-1 -end-1 px-1.5 py-0.5 rounded-md bg-[#0b0e13] border border-cyan-400/60 font-display text-[9px] font-black text-cyan-300 shadow">
            L{profile.level}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-base font-black text-white truncate">{profile.username}</h1>
          <p className="text-xs text-slate-400">
            {profile.isGuest
              ? lang === 'ar'
                ? 'حساب محلي'
                : 'Local Guest'
              : lang === 'ar'
              ? 'حساب Google موثّق'
              : 'Google Verified'}
          </p>
          <div className="flex items-center gap-3 mt-1 text-[11px] font-bold">
            <span className="text-amber-300">{profile.rankPoints} RP</span>
            <span className="text-emerald-300">{winRate}% WR</span>
            <span className="text-rose-300">🔥 {profile.bestStreak}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3">
          <p className="text-[10px] text-slate-400">{lang === 'ar' ? 'انتصارات' : 'Wins'}</p>
          <p className="font-display text-xl font-black text-emerald-300">{profile.wins}</p>
        </div>
        <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3">
          <p className="text-[10px] text-slate-400">{lang === 'ar' ? 'هزائم' : 'Losses'}</p>
          <p className="font-display text-xl font-black text-rose-400">{profile.losses}</p>
        </div>
        <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3">
          <p className="text-[10px] text-slate-400">{lang === 'ar' ? 'تعادل' : 'Draws'}</p>
          <p className="font-display text-xl font-black text-cyan-300">{profile.draws}</p>
        </div>
      </div>

      {/* Settings */}
      <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3.5 space-y-2.5">
        <p className="text-xs font-extrabold text-slate-300">
          {lang === 'ar' ? 'الإعدادات والصوت' : 'Settings & Audio'}
        </p>

        <SettingToggle
          icon={<Volume2 className="w-4 h-4 text-cyan-300" />}
          label={lang === 'ar' ? 'المؤثرات الصوتية' : 'Sound Effects'}
          checked={settings.soundEnabled}
          onToggle={() => onUpdateSettings({ soundEnabled: !settings.soundEnabled })}
        />
        <SettingToggle
          icon={<Music className="w-4 h-4 text-purple-300" />}
          label={lang === 'ar' ? 'موسيقى المعركة' : 'Battle Music'}
          checked={settings.musicEnabled}
          onToggle={() => onUpdateSettings({ musicEnabled: !settings.musicEnabled })}
        />
        <div className="grid grid-cols-3 gap-1.5 ps-6 pb-1">
          {MUSIC_TRACKS.map((track) => {
            const active = settings.musicTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  soundEngine.playTap();
                  onUpdateSettings({ musicTrack: track.id, musicEnabled: true });
                }}
                className={`px-2 py-1.5 rounded-xl text-[10px] font-bold text-center transition active:scale-95 border ${
                  active
                    ? 'bg-purple-600/35 border-purple-400 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                    : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {track.label}
              </button>
            );
          })}
        </div>
        <SettingToggle
          icon={<Smartphone className="w-4 h-4 text-emerald-300" />}
          label={lang === 'ar' ? 'الاهتزاز (Haptic)' : 'Haptic Feedback'}
          checked={settings.hapticsEnabled}
          onToggle={() => {
            const next = !settings.hapticsEnabled;
            onUpdateSettings({ hapticsEnabled: next });
            if (next) triggerHaptic('medium', true);
          }}
        />

        <button
          type="button"
          onClick={() => onUpdateSettings({ lang: lang === 'ar' ? 'en' : 'ar' })}
          className="w-full flex items-center justify-between py-2 px-1 text-xs font-bold text-slate-200"
        >
          <span className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-sky-300" />
            {lang === 'ar' ? 'لغة الواجهة' : 'Language'}
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white/10 text-cyan-300">
            {lang === 'ar' ? 'العربية' : 'English'}
          </span>
        </button>
      </div>

      {/* How to Play, Rules, Privacy, Copyright */}
      <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3.5 space-y-1.5">
        <p className="text-xs font-extrabold text-slate-300 mb-1">
          {lang === 'ar' ? 'الدليل والقوانين' : 'Guide & Legal'}
        </p>
        {infoSections.map((sec) => (
          <button
            key={sec.key}
            type="button"
            onClick={() => {
              soundEngine.playTap();
              triggerHaptic('light');
              setActiveInfo(sec.key);
            }}
            className="w-full flex items-center justify-between py-2.5 px-2 rounded-xl hover:bg-white/5 active:scale-[0.99] transition text-xs font-bold text-slate-200"
          >
            <span className="flex items-center gap-2.5">
              {sec.icon}
              {lang === 'ar' ? sec.titleAr : sec.titleEn}
            </span>
            <ChevronLeft
              className={`w-4 h-4 text-slate-500 ${lang === 'en' ? 'rotate-180' : ''}`}
            />
          </button>
        ))}
      </div>

      {/* Achievements */}
      <div className="space-y-2">
        <p className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
          <Award className="w-4 h-4 text-amber-400" />
          {lang === 'ar' ? 'الإنجازات' : 'Achievements'} ({profile.achievements.length}/
          {ACHIEVEMENTS.length})
        </p>
        <div className="space-y-2">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = profile.achievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-xl p-2.5 border flex items-center gap-3 ${
                  unlocked
                    ? 'bg-emerald-500/10 border-emerald-400/35'
                    : 'bg-white/5 border-white/10 opacity-60'
                }`}
              >
                <span className="text-xl">{ach.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-extrabold text-white">
                    {lang === 'ar' ? ach.titleAr : ach.title}
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {lang === 'ar' ? ach.descriptionAr : ach.description}
                  </p>
                </div>
                <span className="text-[10px] font-bold text-purple-300 shrink-0">
                  +{ach.rewardXp} XP
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onSignOut}
        className="w-full py-3 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-extrabold flex items-center justify-center gap-2 active:scale-95"
      >
        <LogOut className="w-4 h-4" />
        {lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
      </button>

      {/* Info Modal (Frosted Glass) */}
      <AnimatePresence>
        {selectedInfo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setActiveInfo(null)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md flex items-end sm:items-center justify-center p-3"
          >
            <motion.div
              initial={{ y: 24, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-white/[0.08] backdrop-blur-2xl backdrop-saturate-150 border border-white/25 p-5 space-y-3 shadow-[0_20px_60px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.22)]"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  {selectedInfo.icon}
                  {lang === 'ar' ? selectedInfo.titleAr : selectedInfo.titleEn}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveInfo(null)}
                  className="w-8 h-8 rounded-xl bg-white/5 flex items-center justify-center text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {(lang === 'ar' ? selectedInfo.pointsAr : selectedInfo.pointsEn).map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SettingToggle: React.FC<{
  icon: React.ReactNode;
  label: string;
  checked: boolean;
  onToggle: () => void;
}> = ({ icon, label, checked, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="w-full flex items-center justify-between py-1.5 px-1 text-xs font-bold text-slate-200"
  >
    <span className="flex items-center gap-2">
      {icon}
      {label}
    </span>
    <span
      className={`w-10 h-5 rounded-full p-0.5 transition ${
        checked ? 'bg-cyan-500' : 'bg-white/15'
      }`}
    >
      <span
        className={`block w-4 h-4 rounded-full bg-white transition-transform ${
          checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
        }`}
      />
    </span>
  </button>
);

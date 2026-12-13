import React, { useEffect, useState } from 'react';
import { Crown, History, Trash2, Trophy } from 'lucide-react';
import { fetchLeaderboard, LeaderboardEntry } from '../lib/supabase';
import { getFriendSeasonState } from '../lib/multiplayer';
import { FriendSeasonState, GameSettings, MatchRecord, PlayerProfile } from '../types/game';

interface Props {
  profile: PlayerProfile;
  history: MatchRecord[];
  settings: GameSettings;
  onClearHistory: () => Promise<string | null>;
}

export const HistoryLeaderboardScreen: React.FC<Props> = ({
  profile,
  history,
  settings,
  onClearHistory,
}) => {
  const lang = settings.lang;
  const [tab, setTab] = useState<'leaderboard' | 'history'>('leaderboard');
  const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
  const [season, setSeason] = useState<FriendSeasonState | null>(null);
  const [seasonError, setSeasonError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [clearError, setClearError] = useState<string | null>(null);

  useEffect(() => {
    fetchLeaderboard().then(setLeaders);
  }, []);

  useEffect(() => {
    if (profile.isGuest) return;
    let cancelled = false;
    void getFriendSeasonState()
      .then((state) => {
        if (!cancelled) setSeason(state);
      })
      .catch((error) => {
        if (!cancelled) {
          setSeasonError(error instanceof Error ? error.message : String(error));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [profile.isGuest]);

  const tierLabel = (tier: FriendSeasonState['tier']) => {
    if (lang === 'en') return tier[0].toUpperCase() + tier.slice(1);
    return {
      bronze: 'برونزي',
      silver: 'فضي',
      gold: 'ذهبي',
      platinum: 'بلاتيني',
      diamond: 'ماسي',
      master: 'ماستر',
    }[tier];
  };

  const handleClearHistory = async () => {
    setClearing(true);
    setClearError(null);
    try {
      const error = await onClearHistory();
      if (error) setClearError(error);
    } catch (error) {
      setClearError(error instanceof Error ? error.message : String(error));
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="min-h-[100dvh] max-w-md mx-auto p-4 pt-safe pb-24 space-y-4">
        <header className="pt-1">
          <h1 className="text-lg font-black text-white">
            {lang === 'ar' ? 'التصنيف وسجل المباريات' : 'Ranked & Match History'}
          </h1>
        </header>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/5 border border-white/10">
          <button
            type="button"
            onClick={() => setTab('leaderboard')}
            className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              tab === 'leaderboard' ? 'bg-purple-600 text-white' : 'text-slate-400'
            }`}
          >
            <Trophy className="w-4 h-4" />
            {lang === 'ar' ? 'المتصدرون' : 'Leaderboard'}
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`py-2.5 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition ${
              tab === 'history' ? 'bg-purple-600 text-white' : 'text-slate-400'
            }`}
          >
            <History className="w-4 h-4" />
            {lang === 'ar' ? 'سجل المباريات' : 'Match History'}
          </button>
        </div>

        {tab === 'leaderboard' ? (
          <div className="space-y-2">
            {profile.isGuest ? (
              <div className="rounded-2xl bg-[#11151d] border border-white/10 p-4 text-center text-xs text-slate-300">
                {lang === 'ar' ? 'سجّل الدخول بحسابك للمشاركة في الموسم التصنيفي.' : 'Sign in to join the seasonal ranking.'}
              </div>
            ) : seasonError ? (
              <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                {lang === 'ar' ? 'تعذر تحميل بيانات الموسم: ' : 'Could not load season data: '}
                {seasonError}
              </p>
            ) : season ? (
              <section className="rounded-2xl bg-gradient-to-br from-amber-500/15 to-purple-500/10 border border-amber-400/25 p-3 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-black text-amber-200">
                      {lang === 'ar' ? `الموسم ${season.seasonNumber}` : `Season ${season.seasonNumber}`}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {lang === 'ar'
                        ? `ينتهي خلال ${Math.max(0, Math.ceil((Date.parse(season.endsAt) - Date.parse(season.serverNow)) / 86400000))} يوم`
                        : `Ends in ${Math.max(0, Math.ceil((Date.parse(season.endsAt) - Date.parse(season.serverNow)) / 86400000))} days`}
                    </p>
                  </div>
                  <span className="rounded-lg bg-amber-400/15 px-2.5 py-1 text-[10px] font-black text-amber-200">
                    {tierLabel(season.tier)}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-xl bg-black/20 p-2">
                    <p className="text-[9px] text-slate-400">{lang === 'ar' ? 'النقاط' : 'Rating'}</p>
                    <p className="font-display text-sm font-black text-white">{season.rating} RP</p>
                  </div>
                  <div className="rounded-xl bg-black/20 p-2">
                    <p className="text-[9px] text-slate-400">{lang === 'ar' ? 'الترتيب' : 'Rank'}</p>
                    <p className="font-display text-sm font-black text-white">
                      {season.rank === null ? '—' : `#${season.rank}`}
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/20 p-2">
                    <p className="text-[9px] text-slate-400">{lang === 'ar' ? 'السجل' : 'Record'}</p>
                    <p className="font-display text-sm font-black text-white">
                      {season.wins}-{season.losses}-{season.draws}
                    </p>
                  </div>
                </div>
                {season.gamesPlayed === 0 && (
                  <p className="text-center text-[10px] text-slate-300">
                    {lang === 'ar' ? 'العب مباراة صديق عبر الإنترنت لبدء ترتيبك.' : 'Play a Friend vs Friend match to enter the leaderboard.'}
                  </p>
                )}
                {season.latestReward && (
                  <p className="text-center text-[10px] font-bold text-emerald-200">
                    {lang === 'ar'
                      ? `مكافأة الموسم ${season.latestReward.seasonNumber}: ${season.latestReward.coinsAwarded} عملة ولقب ${tierLabel(season.latestReward.tier)}`
                      : `Season ${season.latestReward.seasonNumber} reward: ${season.latestReward.coinsAwarded} coins and ${season.latestReward.title} title`}
                  </p>
                )}
                {season.leaderboard.length > 0 && (
                  <div className="space-y-1 border-t border-white/10 pt-2">
                    {season.leaderboard.slice(0, 5).map((entry) => (
                      <div key={entry.playerId} className="flex items-center justify-between text-[10px]">
                        <span className={entry.playerId === profile.id ? 'font-black text-cyan-200' : 'text-slate-300'}>
                          #{entry.rank} {entry.username}
                        </span>
                        <span className="font-display font-bold text-amber-200">{entry.rating} RP</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              <div className="rounded-2xl bg-[#11151d] border border-white/10 p-3 text-center text-xs text-slate-400">
                {lang === 'ar' ? 'جارٍ تحميل الموسم...' : 'Loading season...'}
              </div>
            )}
            {leaders.map((entry, idx) => (
              <div
                key={entry.id}
                className={`rounded-2xl p-3 border flex items-center justify-between ${
                  entry.id === profile.id
                    ? 'bg-cyan-500/15 border-cyan-400/45'
                    : 'bg-[#11151d] border-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center font-display text-xs font-black ${
                      idx === 0
                        ? 'bg-amber-400 text-slate-950'
                        : idx === 1
                        ? 'bg-slate-300 text-slate-950'
                        : idx === 2
                        ? 'bg-orange-400 text-slate-950'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-white flex items-center gap-1">
                      {entry.username}
                      {idx === 0 && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Lv.{entry.level} • {entry.wins} {lang === 'ar' ? 'فوز' : 'Wins'}
                    </p>
                  </div>
                </div>
                <span className="font-display text-sm font-black text-amber-300">
                  {entry.rankPoints} RP
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {history.length > 0 && (
              <button
                type="button"
                onClick={handleClearHistory}
                disabled={clearing}
                className="w-full flex items-center justify-center gap-2 rounded-xl border border-rose-400/25 bg-rose-500/10 px-3 py-2.5 text-xs font-bold text-rose-300 transition hover:bg-rose-500/15 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                {clearing
                  ? lang === 'ar'
                    ? 'جارٍ حذف السجل...'
                    : 'Clearing history...'
                  : lang === 'ar'
                    ? 'حذف سجل المباريات'
                    : 'Clear match history'}
              </button>
            )}
            {clearError && (
              <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                {lang === 'ar' ? 'تعذر حذف السجل: ' : 'Could not clear history: '}
                {clearError}
              </p>
            )}
            {history.length === 0 ? (
              <div className="rounded-2xl bg-[#11151d] border border-white/10 p-6 text-center text-xs text-slate-400">
                {lang === 'ar'
                  ? 'لم تلعب أي مباراة بعد. ابدأ الآن!'
                  : 'No matches played yet. Start battling!'}
              </div>
            ) : (
              history.map((m) => (
                <div
                  key={m.id}
                  className="rounded-2xl bg-[#11151d] border border-white/10 p-3 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs font-extrabold text-white">
                      vs {m.opponentName}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {m.mode.toUpperCase()} • {new Date(m.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-end">
                    <span
                      className={`text-xs font-black ${
                        m.result === 'win'
                          ? 'text-emerald-300'
                          : m.result === 'loss'
                          ? 'text-rose-400'
                          : 'text-amber-300'
                      }`}
                    >
                      {m.result === 'win'
                        ? lang === 'ar'
                          ? 'فوز'
                          : 'WIN'
                        : m.result === 'loss'
                        ? lang === 'ar'
                          ? 'خسارة'
                          : 'LOSS'
                        : lang === 'ar'
                        ? 'تعادل'
                        : 'DRAW'}{' '}
                      ({m.playerScore}-{m.opponentScore})
                    </span>
                    <p className="text-[10px] text-purple-300 font-display">+{m.xpEarned} XP</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
    </div>
  );
};

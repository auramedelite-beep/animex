import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { motion } from 'framer-motion';
import { ACHIEVEMENTS, FIRST_TIME_REWARD_XP } from './data/achievements';
import {
  createDefaultProfile,
  clearMatchHistory,
  fetchOrCreateCloudProfile,
  loadLocalHistory,
  loadLocalProfile,
  recordMatchToCloud,
  saveLocalProfile,
  signOutAccount,
  supabase,
  syncProfileToCloud,
  NATIVE_AUTH_REDIRECT_URL,
} from './lib/supabase';
import {
  AnimeUniverse,
  GameMode,
  GameSettings,
  MatchRecord,
  MultiplayerRoomState,
  PlayerProfile,
  RoundResolution,
  ScreenType,
} from './types/game';
import { soundEngine } from './utils/sound';
import { setHapticsEnabled } from './utils/haptics';
import { SplashScreen } from './components/SplashScreen';
import { AuthScreen } from './components/AuthScreen';
import { MainMenu } from './components/MainMenu';
import { ModeSelectScreen } from './components/ModeSelectScreen';
import { RoomLobbyScreen } from './components/RoomLobbyScreen';
import { BattleArena } from './components/BattleArena';
import { ResultsScreen } from './components/ResultsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { HistoryLeaderboardScreen } from './components/HistoryLeaderboardScreen';
import { BottomNav } from './components/BottomNav';
import { AnimePickerModal } from './components/AnimePickerModal';

const SETTINGS_KEY = 'anime_clash_settings_v1';
const TAB_ORDER: ScreenType[] = ['menu', 'history', 'profile'];

function loadSettings(): GameSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GameSettings>;
      return {
        soundEnabled: parsed.soundEnabled ?? true,
        musicEnabled: parsed.musicEnabled ?? false,
        musicTrack: parsed.musicTrack ?? 'sawano',
        hapticsEnabled: parsed.hapticsEnabled ?? true,
        lang: parsed.lang ?? 'ar',
      };
    }
  } catch {
    // ignore
  }
  return {
    soundEnabled: true,
    musicEnabled: false,
    musicTrack: 'sawano',
    hapticsEnabled: true,
    lang: 'ar',
  };
}

function applyXpGain(currentXp: number, currentLevel: number, addedXp: number) {
  let xp = currentXp + addedXp;
  let level = currentLevel;
  while (xp >= level * 250) {
    xp -= level * 250;
    level += 1;
  }
  return { xp, level };
}

export default function App() {
  const [screen, setScreen] = useState<ScreenType>('splash');
  const [tabDirection, setTabDirection] = useState(1);
  const prevTabRef = useRef<ScreenType>('menu');

  const [profile, setProfile] = useState<PlayerProfile | null>(() => loadLocalProfile());
  const [history, setHistory] = useState<MatchRecord[]>(() => loadLocalHistory());
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [authCallbackError, setAuthCallbackError] = useState<string | null>(null);
  const handledAuthCallbacksRef = useRef(new Set<string>());

  const [activeMode, setActiveMode] = useState<GameMode>('ai_normal');
  const [animeFilter, setAnimeFilter] = useState<AnimeUniverse>('Random');
  const [animeModePreselected, setAnimeModePreselected] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<
    { type: 'mode'; mode: GameMode } | { type: 'lobby' } | null
  >(null);
  const [activeRoom, setActiveRoom] = useState<MultiplayerRoomState | null>(null);
  const [roomRole, setRoomRole] = useState<'host' | 'guest'>('host');
  const [lastResult, setLastResult] = useState<{
    playerScore: number;
    opponentScore: number;
    opponentName: string;
    xpEarned: number;
    rankDelta: number;
    newlyUnlockedAchievements: string[];
    history: RoundResolution[];
  } | null>(null);

  const navigateTo = useCallback((next: ScreenType) => {
    const prevIdx = TAB_ORDER.indexOf(prevTabRef.current);
    const nextIdx = TAB_ORDER.indexOf(next);
    if (prevIdx !== -1 && nextIdx !== -1) {
      setTabDirection(nextIdx >= prevIdx ? 1 : -1);
      prevTabRef.current = next;
    }
    setScreen(next);
  }, []);

  // Handle Android hardware / gesture Back button
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const handleBack = () => {
      if (pendingTarget) {
        setPendingTarget(null);
        return;
      }
      if (screen === 'lobby') {
        navigateTo('mode_select');
        return;
      }
      if (screen === 'mode_select') {
        setAnimeModePreselected(false);
        navigateTo('menu');
        return;
      }
      if (screen === 'battle' || screen === 'results') {
        navigateTo('menu');
        return;
      }
      if (screen === 'history' || screen === 'profile') {
        navigateTo('menu');
        return;
      }
      if (screen === 'menu' || screen === 'auth' || screen === 'splash') {
        CapacitorApp.exitApp();
      }
    };

    const listenerPromise = CapacitorApp.addListener('backButton', handleBack);
    return () => {
      listenerPromise.then((h) => h.remove()).catch(() => {});
    };
  }, [screen, pendingTarget, navigateTo]);

  // Sync HTML dir/lang and sound settings
  useEffect(() => {
    document.documentElement.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = settings.lang;
    soundEngine.setSoundEnabled(settings.soundEnabled);
    soundEngine.setMusicTrack(settings.musicTrack);
    soundEngine.setMusicEnabled(settings.musicEnabled);
    setHapticsEnabled(settings.hapticsEnabled);
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  // Listen to Supabase Google OAuth session
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session?.user) {
        const cloudProfile = await fetchOrCreateCloudProfile(data.session.user);
        setProfile(cloudProfile);
        saveLocalProfile(cloudProfile);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        const cloudProfile = await fetchOrCreateCloudProfile(session.user);
        setProfile(cloudProfile);
        saveLocalProfile(cloudProfile);
        setScreen((prev) => (prev === 'auth' || prev === 'splash' ? 'menu' : prev));
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const client = supabase;
    if (!client || !Capacitor.isNativePlatform()) return;
    let active = true;

    const handleAuthCallback = async (url: string) => {
      if (!url.startsWith(NATIVE_AUTH_REDIRECT_URL)) return;
      if (handledAuthCallbacksRef.current.has(url)) return;
      handledAuthCallbacksRef.current.add(url);

      try {
        const callbackUrl = new URL(url);
        const callbackError =
          callbackUrl.searchParams.get('error_description') ??
          callbackUrl.searchParams.get('error');
        if (callbackError) throw new Error(callbackError);

        const { error } = await client.auth.exchangeCodeForSession(url);
        if (error) throw error;
        if (active) setAuthCallbackError(null);
      } catch (error) {
        if (active) {
          setAuthCallbackError(error instanceof Error ? error.message : String(error));
        }
      } finally {
        try {
          await Browser.close();
        } catch (error) {
          console.warn('Unable to close the OAuth browser window:', error);
        }
      }
    };

    const listenerPromise = CapacitorApp.addListener('appUrlOpen', ({ url }) => {
      void handleAuthCallback(url);
    });

    void CapacitorApp.getLaunchUrl()
      .then((launch) => {
        if (launch?.url) return handleAuthCallback(launch.url);
      })
      .catch((error) => {
        if (active) {
          setAuthCallbackError(error instanceof Error ? error.message : String(error));
        }
      });

    return () => {
      active = false;
      listenerPromise.then((listener) => listener.remove()).catch(() => {});
    };
  }, []);

  const handleSplashComplete = useCallback(() => {
    setScreen(profile ? 'menu' : 'auth');
  }, [profile]);

  const handlePlayAsGuest = (customName?: string) => {
    const fresh = createDefaultProfile(
      `guest-${Date.now()}`,
      customName || (settings.lang === 'ar' ? 'مقاتل الظل' : 'Shadow Fighter'),
      true
    );
    setProfile(fresh);
    saveLocalProfile(fresh);
    setScreen('menu');
  };

  const handleUpdateSettings = (patch: Partial<GameSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const canClaimFirstTimeReward = useMemo(
    () => Boolean(profile && !profile.lastDailyClaim),
    [profile]
  );

  const handleClaimFirstTimeReward = () => {
    if (!profile || !canClaimFirstTimeReward) return;
    const { xp, level } = applyXpGain(profile.xp, profile.level, FIRST_TIME_REWARD_XP);
    const updated: PlayerProfile = {
      ...profile,
      xp,
      level,
      lastDailyClaim: new Date().toISOString(),
    };
    soundEngine.playWin();
    setProfile(updated);
    syncProfileToCloud(updated);
  };

  const handleStartMode = (mode: GameMode) => {
    if (animeModePreselected) {
      setAnimeModePreselected(false);
      setActiveMode(mode);
      setActiveRoom(null);
      setScreen('battle');
      return;
    }
    setPendingTarget({ type: 'mode', mode });
  };

  const handleChooseAnimeMode = (anime: AnimeUniverse, mode: 'ai' | 'friend') => {
    setAnimeFilter(anime);
    setAnimeModePreselected(mode === 'ai');
    if (mode === 'ai') {
      navigateTo('mode_select');
    } else {
      navigateTo('lobby');
    }
  };

  const handleOpenLobbyWithPicker = () => {
    setAnimeModePreselected(false);
    setPendingTarget({ type: 'lobby' });
  };

  const handleAnimeSelected = (chosen: AnimeUniverse) => {
    setAnimeFilter(chosen);
    setAnimeModePreselected(false);
    const target = pendingTarget;
    setPendingTarget(null);
    if (!target) return;
    if (target.type === 'lobby') {
      navigateTo('lobby');
    } else {
      setActiveMode(target.mode);
      setActiveRoom(null);
      setScreen('battle');
    }
  };

  const handlePvPReady = (room: MultiplayerRoomState, role: 'host' | 'guest') => {
    setActiveMode('pvp_friend');
    setActiveRoom(room);
    setRoomRole(role);
    setScreen('battle');
  };

  const handleMatchEnd = (summary: {
    playerScore: number;
    opponentScore: number;
    opponentName: string;
    history: RoundResolution[];
    usedHiddenAndWon: boolean;
  }) => {
    if (!profile) return;
    const isWin = summary.playerScore > summary.opponentScore;
    const isDraw = summary.playerScore === summary.opponentScore;

    const baseXp = isWin ? 120 : isDraw ? 70 : 45;
    const rankDelta =
      activeMode === 'ranked' || activeMode === 'pvp_friend'
        ? isWin
          ? 28
          : isDraw
          ? 4
          : -16
        : isWin
        ? 10
        : 0;

    const newStreak = isWin ? profile.winStreak + 1 : 0;
    const bestStreak = Math.max(profile.bestStreak, newStreak);

    const previewLevel = applyXpGain(profile.xp, profile.level, baseXp).level;

    const earnedAchs: string[] = [];
    const checkAch = (id: string, cond: boolean) => {
      if (cond && !profile.achievements.includes(id)) {
        earnedAchs.push(id);
      }
    };
    checkAch('first_victory', isWin);
    checkAch('hidden_gambler', summary.usedHiddenAndWon);
    checkAch('streak_3', bestStreak >= 3);
    checkAch('expert_slayer', isWin && activeMode === 'ai_expert');
    checkAch('level_5', previewLevel >= 5);

    const achBonusXp = earnedAchs.reduce((acc, id) => {
      const def = ACHIEVEMENTS.find((a) => a.id === id);
      return acc + (def?.rewardXp ?? 0);
    }, 0);

    const totalXpEarned = baseXp + achBonusXp;
    const { xp, level } = applyXpGain(profile.xp, profile.level, totalXpEarned);

    const updatedProfile: PlayerProfile = {
      ...profile,
      xp,
      level,
      rankPoints: Math.max(0, profile.rankPoints + rankDelta),
      wins: profile.wins + (isWin ? 1 : 0),
      losses: profile.losses + (!isWin && !isDraw ? 1 : 0),
      draws: profile.draws + (isDraw ? 1 : 0),
      winStreak: newStreak,
      bestStreak,
      achievements: [...profile.achievements, ...earnedAchs],
    };

    const matchRec: MatchRecord = {
      id: `m-${Date.now()}`,
      opponentName: summary.opponentName,
      mode: activeMode,
      result: isWin ? 'win' : isDraw ? 'draw' : 'loss',
      playerScore: summary.playerScore,
      opponentScore: summary.opponentScore,
      xpEarned: totalXpEarned,
      rankDelta,
      createdAt: new Date().toISOString(),
    };

    setProfile(updatedProfile);
    setHistory((prev) => [matchRec, ...prev]);
    syncProfileToCloud(updatedProfile);
    recordMatchToCloud(updatedProfile.id, updatedProfile.isGuest, matchRec);

    setLastResult({
      ...summary,
      xpEarned: totalXpEarned,
      rankDelta,
      newlyUnlockedAchievements: earnedAchs,
    });
    setScreen('results');
  };

  const handleSignOut = async () => {
    await signOutAccount();
    localStorage.removeItem('anime_clash_profile_v1');
    setProfile(null);
    setScreen('auth');
  };

  const handleClearHistory = async () => {
    if (!profile) return 'No active profile.';
    const error = await clearMatchHistory(profile.id, profile.isGuest);
    if (error) return error;
    setHistory([]);
    return null;
  };

  const isTabScreen = TAB_ORDER.includes(screen) && Boolean(profile);
  const slideOffset = (settings.lang === 'ar' ? -1 : 1) * tabDirection * 28;

  return (
    <div className="min-h-[100dvh] bg-[#080a0e] text-white anime-grid-bg overflow-x-hidden">
      {screen === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}

      {screen === 'auth' && (
        <AuthScreen
          lang={settings.lang}
          onPlayAsGuest={handlePlayAsGuest}
          authCallbackError={authCallbackError}
          onClearAuthCallbackError={() => setAuthCallbackError(null)}
        />
      )}

      {isTabScreen && profile && (
        <>
          <motion.div
            key={screen}
            initial={{ opacity: 0.6, x: slideOffset }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            {screen === 'menu' && (
              <MainMenu
                profile={profile}
                settings={settings}
                canClaimFirstTimeReward={canClaimFirstTimeReward}
                onClaimFirstTimeReward={handleClaimFirstTimeReward}
                onChooseAnimeMode={handleChooseAnimeMode}
                onStartQuickMode={handleStartMode}
                onNavigate={(s) =>
                  s === 'lobby' ? handleOpenLobbyWithPicker() : navigateTo(s)
                }
                onToggleSound={() =>
                  handleUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
              />
            )}
            {screen === 'history' && (
              <HistoryLeaderboardScreen
                profile={profile}
                history={history}
                settings={settings}
                onClearHistory={handleClearHistory}
              />
            )}
            {screen === 'profile' && (
              <ProfileScreen
                profile={profile}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onSignOut={handleSignOut}
              />
            )}
          </motion.div>

          <BottomNav active={screen} lang={settings.lang} onNavigate={navigateTo} />
        </>
      )}

      {screen === 'mode_select' && (
        <ModeSelectScreen
          lang={settings.lang}
          onSelectMode={handleStartMode}
          onOpenLobby={handleOpenLobbyWithPicker}
          onBack={() => {
            setAnimeModePreselected(false);
            navigateTo('menu');
          }}
        />
      )}

      {screen === 'lobby' && profile && (
        <RoomLobbyScreen
          profile={profile}
          animeFilter={animeFilter}
          lang={settings.lang}
          onMatchReady={handlePvPReady}
          onBack={() => navigateTo('mode_select')}
        />
      )}

      {screen === 'battle' && profile && (
        <BattleArena
          mode={activeMode}
          animeFilter={animeFilter}
          playerName={profile.username}
          settings={settings}
          onToggleSound={() => handleUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          room={activeRoom}
          myRole={roomRole}
          onMatchEnd={handleMatchEnd}
          onExit={() => navigateTo('menu')}
        />
      )}

      {screen === 'results' && lastResult && (
        <ResultsScreen
          lang={settings.lang}
          playerScore={lastResult.playerScore}
          opponentScore={lastResult.opponentScore}
          opponentName={lastResult.opponentName}
          xpEarned={lastResult.xpEarned}
          rankDelta={lastResult.rankDelta}
          newlyUnlockedAchievements={lastResult.newlyUnlockedAchievements}
          history={lastResult.history}
          onRematch={() => setScreen('battle')}
          onMainMenu={() => navigateTo('menu')}
        />
      )}

      <AnimePickerModal
        open={Boolean(pendingTarget)}
        lang={settings.lang}
        onSelect={handleAnimeSelected}
        onClose={() => setPendingTarget(null)}
      />
    </div>
  );
}

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { App as CapacitorApp } from '@capacitor/app';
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
  saveLocalHistory,
  saveLocalProfile,
  signOutAccount,
  supabase,
  syncProfileToCloud,
} from './lib/supabase';
import {
  AnimeUniverse,
  GameMode,
  GameSettings,
  MatchOutcome,
  MatchRecord,
  MultiplayerRoomState,
  PlayerProfile,
  RoundResolution,
  ScreenType,
} from './types/game';
import { soundEngine } from './utils/sound';
import { setHapticsEnabled } from './utils/haptics';
import { SplashScreen } from './components/SplashScreen';
import { ApkUpdateModal } from './components/ApkUpdateModal';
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
import {
  initializeAndCheckUpdates,
  installAndroidUpdate,
  listenForAndroidUpdateProgress,
  type AndroidUpdate,
  type UpdateUiState,
} from './lib/appUpdates';
import {
  findActiveFriendMatch,
  getFriendMatchState,
  reportFriendMatch,
  requestFriendRematch,
  subscribeToRoom,
} from './lib/multiplayer';

const SETTINGS_KEY = 'anime_clash_settings_v1';
const TAB_ORDER: ScreenType[] = ['menu', 'history', 'profile'];

function getUpdateErrorMessage(error: unknown, lang: string): string {
  if (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === 'INSTALL_PERMISSION_REQUIRED'
  ) {
    return lang === 'ar'
      ? 'اسمح للتطبيق بتثبيت التطبيقات من الإعدادات، ثم اضغط زر التحديث مرة أخرى.'
      : 'Allow this app to install apps in Settings, then tap update again.';
  }
  return error instanceof Error ? error.message : String(error);
}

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
        theme: parsed.theme ?? 'dark',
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
    theme: 'dark',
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
  const [visitedTabs, setVisitedTabs] = useState<Set<ScreenType>>(() => new Set(['menu']));
  const screenRef = useRef(screen);

  const [profile, setProfile] = useState<PlayerProfile | null>(() => loadLocalProfile());
  const [history, setHistory] = useState<MatchRecord[]>(() => loadLocalHistory());
  const [settings, setSettings] = useState<GameSettings>(() => loadSettings());
  const [updateUiState, setUpdateUiState] = useState<UpdateUiState>({ status: 'idle' });

  const [activeMode, setActiveMode] = useState<GameMode>('ai_normal');
  const [animeFilter, setAnimeFilter] = useState<AnimeUniverse>('Attack on Titan');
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
    outcome: MatchOutcome;
    finishReason?: string | null;
    xpEarned: number;
    rankDelta: number;
    newlyUnlockedAchievements: string[];
    history: RoundResolution[];
    isPvP: boolean;
  } | null>(null);
  const [rematchPending, setRematchPending] = useState(false);
  const [rematchError, setRematchError] = useState<string | null>(null);
  const [onlineError, setOnlineError] = useState<string | null>(null);
  const [apkPromptVisible, setApkPromptVisible] = useState(false);
  const [apkPromptUpdate, setApkPromptUpdate] = useState<AndroidUpdate | null>(null);
  const [apkDownloadProgress, setApkDownloadProgress] = useState(0);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  const runUpdateCheck = useCallback(async () => {
    setUpdateUiState({ status: 'checking' });
    try {
      const result = await initializeAndCheckUpdates();
      setUpdateUiState({ status: 'checked', result });
    } catch (error) {
      setUpdateUiState({
        status: 'error',
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }, []);

  const handleInstallAndroidUpdate = useCallback(async () => {
    const result =
      'result' in updateUiState ? updateUiState.result : undefined;
    if (!result?.apkUpdate) return;

    setApkDownloadProgress(0);
    setUpdateUiState({ status: 'installing', progress: 0 });
    let removeProgressListener: (() => Promise<void>) | null = null;
    try {
      removeProgressListener = await listenForAndroidUpdateProgress((progress) => {
        setApkDownloadProgress(progress);
        setUpdateUiState({ status: 'installing', progress });
      });
      await installAndroidUpdate(result.apkUpdate);
      setApkDownloadProgress(100);
      setUpdateUiState({ status: 'installer-opened' });
      setApkPromptVisible(false);
    } catch (error) {
      setUpdateUiState({
        status: 'error',
        error: getUpdateErrorMessage(error, settings.lang),
        result,
      });
    } finally {
      await removeProgressListener?.();
    }
  }, [settings.lang, updateUiState]);

  useEffect(() => {
    if (
      updateUiState.status !== 'checked' ||
      !updateUiState.result.apkUpdate
    ) return;

    const versionCode = updateUiState.result.apkUpdate.versionCode;
    setApkPromptUpdate(updateUiState.result.apkUpdate);
    const dismissed = localStorage.getItem(`anime_clash_apk_later_v1:${versionCode}`);
    setApkPromptVisible(dismissed !== 'true');
  }, [updateUiState]);

  const handleDismissApkUpdate = useCallback(() => {
    if (apkPromptUpdate) {
      localStorage.setItem(`anime_clash_apk_later_v1:${apkPromptUpdate.versionCode}`, 'true');
    }
    setApkPromptVisible(false);
  }, [apkPromptUpdate]);

  useEffect(() => {
    if (Capacitor.getPlatform() !== 'android') return;
    void runUpdateCheck();
  }, [runUpdateCheck]);

  const navigateTo = useCallback((next: ScreenType) => {
    if (TAB_ORDER.includes(next)) {
      setVisitedTabs((visited) => {
        if (visited.has(next)) return visited;
        const updated = new Set(visited);
        updated.add(next);
        return updated;
      });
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
    document.documentElement.dataset.theme = settings.theme;
    document.documentElement.style.colorScheme = settings.theme;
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
    if (!profile || profile.isGuest || !supabase) return;
    let cancelled = false;
    void findActiveFriendMatch()
      .then((activeMatch) => {
        if (cancelled || !activeMatch) return;
        if (!['splash', 'auth', 'menu'].includes(screenRef.current)) return;
        setOnlineError(null);
        setActiveRoom(activeMatch.room);
        setRoomRole(activeMatch.role);
        setActiveMode('pvp_friend');
        setScreen('battle');
      })
      .catch((error) => {
        if (!cancelled) {
          setOnlineError(error instanceof Error ? error.message : String(error));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [profile?.id, profile?.isGuest]);

  useEffect(() => {
    if (!rematchPending) return;
    const timer = window.setTimeout(() => setRematchPending(false), 120_000);
    return () => window.clearTimeout(timer);
  }, [rematchPending]);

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

  const handlePvPReady = useCallback((room: MultiplayerRoomState, role: 'host' | 'guest') => {
    setActiveMode('pvp_friend');
    setActiveRoom(room);
    setRoomRole(role);
    setScreen('battle');
  }, []);

  const handleMatchEnd = (summary: {
    playerScore: number;
    opponentScore: number;
    opponentName: string;
    outcome?: MatchOutcome;
    finishReason?: string | null;
    history: RoundResolution[];
    usedHiddenAndWon: boolean;
    xpEarned?: number;
    rankDelta?: number;
    newlyUnlockedAchievements?: string[];
    serverAuthoritative?: boolean;
  }) => {
    if (!profile) return;
    const outcome =
      summary.outcome ??
      (summary.playerScore > summary.opponentScore
        ? 'win'
        : summary.playerScore === summary.opponentScore
        ? 'draw'
        : 'loss');
    const isWin = outcome === 'win';
    const isDraw = outcome === 'draw';

    if (activeMode === 'pvp_friend' && summary.serverAuthoritative) {
      const earnedXp = summary.xpEarned ?? 0;
      const serverRankDelta = summary.rankDelta ?? 0;
      const achievements = summary.newlyUnlockedAchievements ?? [];
      const record: MatchRecord = {
        id: `friend-match-${activeRoom?.id ?? Date.now()}`,
        opponentName: summary.opponentName,
        mode: 'pvp_friend',
        result: isWin ? 'win' : isDraw ? 'draw' : 'loss',
        playerScore: summary.playerScore,
        opponentScore: summary.opponentScore,
        xpEarned: earnedXp,
        rankDelta: serverRankDelta,
        createdAt: new Date().toISOString(),
      };

      const finish = async () => {
        let updatedProfile = profile;
        try {
          if (!supabase) {
            setOnlineError('Supabase is unavailable; server-updated profile data could not be loaded.');
          } else {
            const { data, error } = await supabase.auth.getUser();
            if (error || !data.user || data.user.id !== profile.id) {
              setOnlineError(error?.message ?? 'Could not verify the signed-in player after the match.');
            } else {
              updatedProfile = await fetchOrCreateCloudProfile(data.user);
            }
          }
        } catch (refreshError) {
          setOnlineError(refreshError instanceof Error ? refreshError.message : String(refreshError));
        }
        setProfile(updatedProfile);
        saveLocalProfile(updatedProfile);
        setHistory((previous) => {
          const next = [record, ...previous];
          saveLocalHistory(next);
          return next;
        });
        setLastResult({
          ...summary,
          outcome,
          xpEarned: earnedXp,
          rankDelta: serverRankDelta,
          newlyUnlockedAchievements: achievements,
          isPvP: true,
        });
        setRematchPending(false);
        setRematchError(null);
        setScreen('results');
      };
      void finish();
      return;
    }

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
      outcome,
      xpEarned: totalXpEarned,
      rankDelta,
      newlyUnlockedAchievements: earnedAchs,
      isPvP: false,
    });
    setScreen('results');
  };

  const handleRematch = async () => {
    if (!lastResult?.isPvP || !activeRoom) {
      setScreen('battle');
      return;
    }
    setRematchPending(true);
    setRematchError(null);
    try {
      const newMatchId = await requestFriendRematch(activeRoom);
      if (!newMatchId) return;
      const nextRoom = await getFriendMatchState(newMatchId);
      setActiveRoom(nextRoom);
      setRoomRole(nextRoom.role);
      setRematchPending(false);
      setScreen('battle');
    } catch (error) {
      setRematchPending(false);
      setRematchError(error instanceof Error ? error.message : String(error));
    }
  };

  useEffect(() => {
    if (screen !== 'results' || !lastResult?.isPvP || !activeRoom) return;
    let cancelled = false;
    const unsubscribe = subscribeToRoom(
      activeRoom,
      (updated) => {
        setActiveRoom(updated);
        if (updated.rematchMatchId) {
          void getFriendMatchState(updated.rematchMatchId)
            .then((nextRoom) => {
              if (cancelled) return;
              setActiveRoom(nextRoom);
              setRoomRole(nextRoom.role);
              setRematchPending(false);
              setRematchError(null);
              setScreen('battle');
            })
            .catch((error) => {
              if (!cancelled) {
                setRematchError(error instanceof Error ? error.message : String(error));
              }
            });
        }
      },
      (error) => setRematchError(error.message)
    );
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [screen, lastResult?.isPvP, activeRoom?.id]);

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

  return (
    <div className="app-theme-shell min-h-[100dvh] bg-[#080a0e] text-white anime-grid-bg overflow-x-hidden">
      {apkPromptVisible && apkPromptUpdate && (
          <ApkUpdateModal
            open
            lang={settings.lang}
            update={apkPromptUpdate}
            installing={updateUiState.status === 'installing'}
            progress={apkDownloadProgress}
            error={updateUiState.status === 'error' ? updateUiState.error : null}
            onUpdate={() => void handleInstallAndroidUpdate()}
            onLater={handleDismissApkUpdate}
          />
        )}
      {onlineError && (
        <div className="fixed top-3 left-3 right-3 z-[100] mx-auto max-w-md rounded-xl border border-amber-400/40 bg-amber-950/90 p-3 text-center text-xs text-amber-100 shadow-xl">
          <div role="alert">{onlineError}</div>
          <button
            type="button"
            className="mt-1 underline"
            onClick={() => setOnlineError(null)}
          >
            {settings.lang === 'ar' ? 'إغلاق' : 'Dismiss'}
          </button>
        </div>
      )}
      {screen === 'splash' && <SplashScreen onComplete={handleSplashComplete} />}

      {screen === 'auth' && (
        <AuthScreen
          lang={settings.lang}
          onPlayAsGuest={handlePlayAsGuest}
        />
      )}

      {isTabScreen && profile && (
        <>
          {visitedTabs.has('menu') && (
            <motion.div
              aria-hidden={screen !== 'menu'}
              initial={false}
              animate={{ opacity: screen === 'menu' ? 1 : 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={`tab-screen-transition ${screen === 'menu' ? '' : 'hidden'}`}
            >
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
            </motion.div>
          )}
          {visitedTabs.has('history') && (
            <motion.div
              aria-hidden={screen !== 'history'}
              initial={false}
              animate={{ opacity: screen === 'history' ? 1 : 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={`tab-screen-transition ${screen === 'history' ? '' : 'hidden'}`}
            >
              <HistoryLeaderboardScreen
                profile={profile}
                history={history}
                settings={settings}
                onClearHistory={handleClearHistory}
              />
            </motion.div>
          )}
          {visitedTabs.has('profile') && (
            <motion.div
              aria-hidden={screen !== 'profile'}
              initial={false}
              animate={{ opacity: screen === 'profile' ? 1 : 0 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={`tab-screen-transition ${screen === 'profile' ? '' : 'hidden'}`}
            >
              <ProfileScreen
                profile={profile}
                settings={settings}
                updateUiState={updateUiState}
                onCheckForUpdates={runUpdateCheck}
                onInstallAndroidUpdate={handleInstallAndroidUpdate}
                onUpdateSettings={handleUpdateSettings}
                onSignOut={handleSignOut}
              />
            </motion.div>
          )}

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
          outcome={lastResult.outcome}
          opponentName={lastResult.opponentName}
          xpEarned={lastResult.xpEarned}
          rankDelta={lastResult.rankDelta}
          newlyUnlockedAchievements={lastResult.newlyUnlockedAchievements}
          history={lastResult.history}
          isPvP={lastResult.isPvP}
          matchId={activeRoom?.id ?? null}
          finishReason={lastResult.finishReason}
          rematchPending={rematchPending}
          opponentRematchRequested={Boolean(activeRoom?.rematchRequestedByOpponent)}
          rematchError={rematchError}
          onRematch={() => void handleRematch()}
          onMainMenu={() => navigateTo('menu')}
          onReportMatch={
            activeRoom?.id
              ? (reason) => reportFriendMatch(activeRoom.id, reason)
              : undefined
          }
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

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LogOut,
  Swords,
  Timer,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { getCardById } from '../data/characters';
import { drawRandomCard } from '../engine/aiEngine';
import { pickRoundModifier, resolveCombatRound, ROUND_MODIFIERS } from '../engine/combatEngine';
import {
  acknowledgeFriendRound,
  getFriendMatchState,
  submitRoomChoice,
  subscribeToRoom,
} from '../lib/multiplayer';
import {
  AnimeCard,
  AnimeUniverse,
  CombatBreakdown,
  FriendMatchCardResult,
  FriendRoundResult,
  GameMode,
  GameSettings,
  MatchOutcome,
  MultiplayerRoomState,
  RoundModifier,
  RoundResolution,
} from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';
import { AnimeCardView } from './AnimeCardView';

interface Props {
  mode: GameMode;
  animeFilter?: AnimeUniverse;
  playerName: string;
  settings: GameSettings;
  onToggleSound: () => void;
  room?: MultiplayerRoomState | null;
  myRole?: 'host' | 'guest';
  onMatchEnd: (summary: {
    playerScore: number;
    opponentScore: number;
    opponentName: string;
    history: RoundResolution[];
    outcome?: MatchOutcome;
    finishReason?: string | null;
    usedHiddenAndWon: boolean;
    xpEarned?: number;
    rankDelta?: number;
    newlyUnlockedAchievements?: string[];
    serverAuthoritative?: boolean;
  }) => void;
  onExit: () => void;
}

type BattlePhase = 'selecting' | 'waiting_pvp' | 'pause' | 'flip' | 'stats' | 'clash';

const AI_MAX_ROUNDS = 10;
const PVP_MAX_ROUNDS = 5;
const ROUND_SECONDS = 20;

function createServerBreakdown(result: FriendMatchCardResult): CombatBreakdown {
  return { powerRating: result.power };
}

function toRoundResolution(
  result: FriendRoundResult,
  room: MultiplayerRoomState
): RoundResolution {
  const playerResult = room.role === 'host' ? result.host : result.guest;
  const opponentResult = room.role === 'host' ? result.guest : result.host;
  const playerCard = getCardById(playerResult.cardId);
  const opponentCard = getCardById(opponentResult.cardId);
  if (playerCard.id !== playerResult.cardId || opponentCard.id !== opponentResult.cardId) {
    throw new Error('The server returned a card that is not in the local catalog.');
  }
  const winner =
    result.winnerId === room.hostId
      ? room.role === 'host' ? 'player' : 'opponent'
      : result.winnerId === room.guestId
      ? room.role === 'guest' ? 'player' : 'opponent'
      : 'draw';

  return {
    roundNumber: result.roundNumber,
    modifier: pickRoundModifier(result.roundNumber, `server-round-${result.roundNumber}`),
    playerChoice: playerResult.choice,
    opponentChoice: opponentResult.choice,
    playerCard,
    opponentCard,
    playerBreakdown: createServerBreakdown(playerResult),
    opponentBreakdown: createServerBreakdown(opponentResult),
    winner,
    seed: `server-round-${result.roundNumber}`,
  };
}

export const BattleArena: React.FC<Props> = ({
  mode,
  animeFilter = 'Attack on Titan',
  playerName,
  settings,
  onToggleSound,
  room: initialRoom,
  myRole = 'host',
  onMatchEnd,
  onExit,
}) => {
  const lang = settings.lang;
  const isPvP = mode === 'pvp_friend' && Boolean(initialRoom);
  const maxRounds = isPvP ? PVP_MAX_ROUNDS : AI_MAX_ROUNDS;

  const [room, setRoom] = useState<MultiplayerRoomState | null>(initialRoom ?? null);
  const [pvpStateLoaded, setPvpStateLoaded] = useState(!isPvP);
  const [round, setRound] = useState(1);
  const [playerScore, setPlayerScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [phase, setPhase] = useState<BattlePhase>('selecting');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [browserOnline, setBrowserOnline] = useState(
    () => typeof navigator === 'undefined' || navigator.onLine
  );

  const usedCardIdsRef = useRef<Set<string>>(new Set());
  const handledResultRef = useRef<string | null>(null);
  const handledFinishRef = useRef(false);
  const lastRoundIdRef = useRef<string | null>(null);
  const serverTimeOffsetRef = useRef(0);

  const [playerVisible, setPlayerVisible] = useState<AnimeCard>(() => {
    const c = drawRandomCard([], animeFilter);
    usedCardIdsRef.current.add(c.id);
    return c;
  });
  const [playerHidden, setPlayerHidden] = useState<AnimeCard>(() => {
    const c = drawRandomCard(Array.from(usedCardIdsRef.current), animeFilter);
    usedCardIdsRef.current.add(c.id);
    return c;
  });
  const [oppVisible, setOppVisible] = useState<AnimeCard>(() =>
    drawRandomCard(Array.from(usedCardIdsRef.current), animeFilter)
  );
  const [oppHidden, setOppHidden] = useState<AnimeCard>(() =>
    drawRandomCard(Array.from(usedCardIdsRef.current), animeFilter)
  );
  const [roundSeed, setRoundSeed] = useState(() => `seed-${Date.now()}`);
  const [modifier, setModifier] = useState<RoundModifier>(() =>
    pickRoundModifier(1, `seed-${Date.now()}`)
  );

  const [playerChoice, setPlayerChoice] = useState<'visible' | 'hidden' | null>(null);
  const [resolution, setResolution] = useState<RoundResolution | null>(null);
  const [history, setHistory] = useState<RoundResolution[]>([]);
  const [showBreakdownModal, setShowBreakdownModal] = useState(false);

  const lockedRef = useRef(false);
  const onMatchEndRef = useRef(onMatchEnd);

  useEffect(() => {
    onMatchEndRef.current = onMatchEnd;
  }, [onMatchEnd]);

  useEffect(() => {
    const handleOnline = () => setBrowserOnline(true);
    const handleOffline = () => setBrowserOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const opponentName = useMemo(() => {
    if (isPvP && room) {
      return myRole === 'host' ? room.guestName || 'Friend' : room.hostName;
    }
    switch (mode) {
      case 'ai_easy':
        return lang === 'ar' ? 'بوت مبتدئ (Easy)' : 'Rookie AI';
      case 'ai_normal':
        return lang === 'ar' ? 'بوت تكتيكي (Normal)' : 'Tactical AI';
      case 'ai_hard':
        return lang === 'ar' ? 'بوت محترف (Hard)' : 'Master AI';
      case 'ai_expert':
        return lang === 'ar' ? 'الذكاء الخارق (Expert)' : 'Overlord AI';
      case 'ranked':
        return lang === 'ar' ? 'متحدّي التصنيف' : 'Ranked Challenger';
      default:
        return 'AI Rival';
    }
  }, [isPvP, room, myRole, mode, lang]);

  // Setup next AI round without repeating any previously seen character
  const setupAIRound = useCallback((nextRoundNum: number) => {
    const used = Array.from(usedCardIdsRef.current);
    const pv = drawRandomCard(used, animeFilter);
    if (usedCardIdsRef.current.has(pv.id)) {
      // Pool was completely exhausted (e.g. AoT 15-card pool across 10 rounds)
      usedCardIdsRef.current.clear();
    }
    usedCardIdsRef.current.add(pv.id);

    const ph = drawRandomCard(Array.from(usedCardIdsRef.current), animeFilter);
    usedCardIdsRef.current.add(ph.id);

    const ov = drawRandomCard(Array.from(usedCardIdsRef.current), animeFilter);
    const oh = drawRandomCard([...Array.from(usedCardIdsRef.current), ov.id], animeFilter);
    const seed = `r${nextRoundNum}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    setPlayerVisible(pv);
    setPlayerHidden(ph);
    setOppVisible(ov);
    setOppHidden(oh);
    setRoundSeed(seed);
    setModifier(pickRoundModifier(nextRoundNum, seed));
    setRound(nextRoundNum);
    setTimeLeft(ROUND_SECONDS);
    setPlayerChoice(null);
    setResolution(null);
    setShowBreakdownModal(false);
    lockedRef.current = false;
    setPhase('selecting');
  }, [animeFilter]);

  // Run dramatic 7-step reveal sequence
  const runRevealSequence = useCallback(
    (
      pChoice: 'visible' | 'hidden',
      oChoice: 'visible' | 'hidden',
      overrideOppCard?: AnimeCard
    ) => {
      const pCard = pChoice === 'visible' ? playerVisible : playerHidden;
      const oCard =
        overrideOppCard ?? (oChoice === 'visible' ? oppVisible : oppHidden);

      const res = resolveCombatRound({
        roundNumber: round,
        playerCard: pCard,
        opponentCard: oCard,
        playerChoice: pChoice,
        opponentChoice: oChoice,
        playerScore,
        opponentScore,
        modifier,
        seed: roundSeed,
      });

      setResolution(res);
      setPhase('pause');

      // Step 1 -> Step 2 (3D Flip)
      setTimeout(() => {
        soundEngine.playFlip();
        triggerHaptic('reveal', settings.hapticsEnabled);
        setPhase('flip');
      }, 380);

      // Step 3 (Stats progressive + Impact)
      setTimeout(() => {
        const isBig =
          pCard.rarity === 'Legendary' ||
          pCard.rarity === 'Mythic' ||
          pCard.rarity === 'Secret';
        soundEngine.playRevealImpact(isBig);
        setPhase('stats');
      }, 1050);

      // Step 4 (Clash & Breakdown)
      setTimeout(() => {
        setPhase('clash');
        setHistory((prev) => [...prev, res]);
        if (res.winner === 'player') {
          setPlayerScore((s) => s + 1);
          soundEngine.playWin();
          triggerHaptic('success', settings.hapticsEnabled);
        } else if (res.winner === 'opponent') {
          setOpponentScore((s) => s + 1);
          soundEngine.playLose();
          triggerHaptic('error', settings.hapticsEnabled);
        }
      }, 1750);
    },
    [
      playerVisible,
      playerHidden,
      oppVisible,
      oppHidden,
      round,
      playerScore,
      opponentScore,
      modifier,
      roundSeed,
      settings.hapticsEnabled,
    ]
  );

  const runPvpRevealSequence = useCallback(
    (result: RoundResolution) => {
      setResolution(result);
      setPhase('pause');
      window.setTimeout(() => {
        soundEngine.playFlip();
        triggerHaptic('reveal', settings.hapticsEnabled);
        setPhase('flip');
      }, 380);
      window.setTimeout(() => {
        const isBig =
          result.playerCard.rarity === 'Legendary' ||
          result.playerCard.rarity === 'Mythic' ||
          result.playerCard.rarity === 'Secret';
        soundEngine.playRevealImpact(isBig);
        setPhase('stats');
      }, 1050);
      window.setTimeout(() => {
        setPhase('clash');
        setHistory((previous) =>
          previous.some((item) => item.roundNumber === result.roundNumber)
            ? previous
            : [...previous, result]
        );
      }, 1750);
    },
    [settings.hapticsEnabled]
  );

  // PvP state and results are read from the server; clients only animate its saved result.
  useEffect(() => {
    if (!isPvP || !initialRoom) return;

    const syncFromServer = (updated: MultiplayerRoomState) => {
      setRoom(updated);
      setPvpStateLoaded(true);
      setSyncError(null);
      serverTimeOffsetRef.current = Date.parse(updated.serverNow) - Date.now();
      setRound(updated.currentRound || 1);
      setPlayerScore(updated.role === 'host' ? updated.hostScore : updated.guestScore);
      setOpponentScore(updated.role === 'host' ? updated.guestScore : updated.hostScore);
      setPlayerChoice(updated.ownChoice);
      setHistory(updated.history.map((item) => toRoundResolution(item, updated)));

      if (updated.ownCards) {
        setPlayerVisible(getCardById(updated.ownCards.visibleCardId));
        setPlayerHidden(getCardById(updated.ownCards.hiddenCardId));
      }

      if (updated.roundId && updated.roundId !== lastRoundIdRef.current) {
        lastRoundIdRef.current = updated.roundId;
        handledResultRef.current = null;
        setResolution(null);
        setShowBreakdownModal(false);
        lockedRef.current = Boolean(updated.ownChoice);
      }

      if (updated.roundResult && updated.roundId && handledResultRef.current !== updated.roundId) {
        handledResultRef.current = updated.roundId;
        const resolutionFromServer = toRoundResolution(updated.roundResult, updated);
        setRoundSeed(resolutionFromServer.seed);
        setModifier(resolutionFromServer.modifier);
        runPvpRevealSequence(resolutionFromServer);
      } else if (updated.status === 'round_active') {
        setPhase(updated.ownChoice ? 'waiting_pvp' : 'selecting');
      } else if (updated.status === 'starting') {
        setPhase('waiting_pvp');
      }

      if (updated.status === 'finished' && !handledFinishRef.current) {
        handledFinishRef.current = true;
        const finalHistory = updated.history.map((item) => toRoundResolution(item, updated));
        const playerScore = updated.role === 'host' ? updated.hostScore : updated.guestScore;
        const opponentScore = updated.role === 'host' ? updated.guestScore : updated.hostScore;
        const playerId = updated.role === 'host' ? updated.hostId : updated.guestId;
        onMatchEndRef.current({
          playerScore,
          opponentScore,
          opponentName: updated.role === 'host' ? updated.guestName || 'Friend' : updated.hostName,
          history: finalHistory,
          outcome: !updated.winnerId ? 'draw' : updated.winnerId === playerId ? 'win' : 'loss',
          finishReason: updated.finishReason,
          usedHiddenAndWon: playerScore > opponentScore && finalHistory.some(
            (item) => item.playerChoice === 'hidden' && item.winner === 'player'
          ),
          xpEarned: updated.reward?.xpEarned ?? 0,
          rankDelta: updated.reward?.rankDelta ?? 0,
          newlyUnlockedAchievements: updated.reward?.achievements ?? [],
          serverAuthoritative: true,
        });
      }
    };

    syncFromServer(initialRoom);
    const unsubscribe = subscribeToRoom(
      initialRoom,
      syncFromServer,
      (error) => setSyncError(error.message)
    );
    return unsubscribe;
  }, [isPvP, initialRoom, myRole, runPvpRevealSequence]);

  // Handle Player Card Selection
  const handleSelect = useCallback(
    async (choice: 'visible' | 'hidden', timedOut = false) => {
      if (lockedRef.current || phase !== 'selecting') return;
      lockedRef.current = true;
      setPlayerChoice(choice);

      if (timedOut) {
        soundEngine.playTimeout();
        triggerHaptic('heavy', settings.hapticsEnabled);
      } else {
        soundEngine.playLockIn();
        triggerHaptic('medium', settings.hapticsEnabled);
      }

      if (isPvP && room) {
        setPhase('waiting_pvp');
        try {
          await submitRoomChoice(room, choice);
        } catch (error) {
          setSyncError(error instanceof Error ? error.message : String(error));
          try {
            const latest = await getFriendMatchState(room.id);
            if (latest.roundId === room.roundId) {
              setRoom(latest);
              setPlayerChoice(latest.ownChoice);
              lockedRef.current = Boolean(latest.ownChoice);
              setPhase(latest.ownChoice ? 'waiting_pvp' : 'selecting');
            }
          } catch (refreshError) {
            setSyncError(refreshError instanceof Error ? refreshError.message : String(refreshError));
          }
        }
        return;
      }

      // In AI/Ranked mode, there are 2 cards on the table (Visible & Hidden):
      // If player picks Hidden, AI takes the Visible card that was on the table.
      // If player picks Visible, AI takes the Hidden card (which flips on reveal).
      if (choice === 'hidden') {
        runRevealSequence('hidden', 'visible', playerVisible);
      } else {
        runRevealSequence('visible', 'hidden', playerHidden);
      }
    },
    [
      phase,
      settings.hapticsEnabled,
      isPvP,
      room,
      myRole,
      runRevealSequence,
    ]
  );

  // AI uses its original local timer; PvP renders the server deadline only.
  useEffect(() => {
    if (isPvP || phase !== 'selecting') return;
    if (timeLeft <= 0) {
      // Deterministic timeout rule: auto-select visible card
      handleSelect('visible', true);
      return;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((t) => t - 1);
      if (timeLeft <= 4) {
        soundEngine.playTick(true);
        triggerHaptic('light', settings.hapticsEnabled);
      } else {
        soundEngine.playTick(false);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [isPvP, phase, timeLeft, handleSelect, settings.hapticsEnabled]);

  useEffect(() => {
    if (!isPvP || room?.status !== 'round_active' || !room.roundDeadline) return;
    const updateCountdown = () => {
      const deadline = Date.parse(room.roundDeadline!);
      const serverNow = Date.now() + serverTimeOffsetRef.current;
      const remaining = Math.max(0, Math.ceil((deadline - serverNow) / 1000));
      setTimeLeft(remaining);
      if (remaining === 0 && !room.ownChoice) setPhase('waiting_pvp');
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 250);
    return () => window.clearInterval(timer);
  }, [isPvP, room?.status, room?.roundDeadline, room?.ownChoice]);

  // Advance to next round or finish match
  const handleNextRound = async () => {
    soundEngine.playTap();
    if (isPvP && room) {
      try {
        await acknowledgeFriendRound(room);
      } catch (error) {
        setSyncError(error instanceof Error ? error.message : String(error));
      }
      return;
    }

    const isFinal = round >= maxRounds;

    if (isFinal) {
      const usedHiddenAndWon =
        playerScore > opponentScore && history.some((h) => h.playerChoice === 'hidden' && h.winner === 'player');
      onMatchEnd({
        playerScore,
        opponentScore,
        opponentName,
        history,
        usedHiddenAndWon,
      });
      return;
    }

    setupAIRound(round + 1);
  };

  const progressPct = (timeLeft / ROUND_SECONDS) * 100;
  const isUrgent = timeLeft <= 3 && phase === 'selecting';

  return (
    <div className="h-[100dvh] max-w-md mx-auto flex flex-col px-3 pt-safe pb-safe relative overflow-hidden">
      {/* === TOP HUD: Opponent & Round === */}
      <header className="relative z-10 shrink-0 pt-1.5 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onExit}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 active:scale-95"
            aria-label="Exit"
          >
            <LogOut className="w-4 h-4" />
          </button>

          {/* Scoreboard Pill */}
          <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-2xl bg-[#11151d]/90 border border-white/10 shadow-lg">
            <div className="text-center">
              <p className="text-[10px] text-cyan-300 font-bold truncate max-w-[74px]">
                {playerName}
              </p>
              <p className="font-display text-lg font-black text-white leading-none">
                {playerScore}
              </p>
            </div>

            <div className="flex flex-col items-center px-1">
              <span className="text-[9px] font-bold uppercase tracking-widest text-purple-300">
                {isPvP
                  ? lang === 'ar' ? `الجولة ${round}` : `ROUND ${round}`
                  : lang === 'ar' ? `جولة ${round}/${maxRounds}` : `R${round}/${maxRounds}`}
              </span>
              <Swords className="w-4 h-4 text-rose-400 my-0.5" />
            </div>

            <div className="text-center">
              <p className="text-[10px] text-rose-300 font-bold truncate max-w-[74px]">
                {opponentName}
              </p>
              <p className="font-display text-lg font-black text-white leading-none">
                {opponentScore}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 active:scale-95"
            aria-label="Toggle Sound"
          >
            {settings.soundEnabled ? <Volume2 className="w-4 h-4 text-cyan-300" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>

      </header>

      {/* === CENTER STAGE === */}
      <main className="relative z-10 flex-1 min-h-0 overflow-y-auto py-2 flex flex-col justify-center">
        {isPvP && room && (
          <div
            role="status"
            className={`mb-2 p-2 rounded-xl border text-[10px] text-center font-bold ${
              !browserOnline || !room.meConnected
                ? 'bg-rose-500/10 border-rose-400/30 text-rose-200'
                : syncError || !room.opponentConnected
                ? 'bg-amber-500/10 border-amber-400/30 text-amber-200'
                : 'bg-emerald-500/10 border-emerald-400/30 text-emerald-200'
            }`}
          >
            {!browserOnline || !room.meConnected
              ? lang === 'ar' ? 'جاري إعادة الاتصال بالخادم — المباراة محفوظة.' : 'Reconnecting to server — match state is saved.'
              : !room.opponentConnected
              ? lang === 'ar' ? 'انقطع اتصال الخصم؛ لديه 30 ثانية للعودة.' : 'Opponent disconnected; they have 30 seconds to reconnect.'
              : syncError
              ? lang === 'ar' ? 'جارٍ إعادة مزامنة المباراة مع الخادم.' : 'Resynchronizing match state with the server.'
              : lang === 'ar' ? 'اتصال المباراة متزامن.' : 'Match connection is synchronized.'}
          </div>
        )}
        {syncError && (
          <div className="mb-2 p-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-[10px] text-amber-200 text-center">
            {syncError}
          </div>
        )}
        {isPvP && room?.status === 'starting' && (
          <div className="py-10 text-center space-y-3">
            <Timer className="w-8 h-8 text-cyan-300 animate-pulse mx-auto" />
            <p className="text-sm font-bold text-white">
              {lang === 'ar' ? 'جارٍ مزامنة المباراة مع الخادم...' : 'Synchronizing the match with the server...'}
            </p>
          </div>
        )}

        {/* SELECTION PHASE */}
        {(phase === 'selecting' || phase === 'waiting_pvp') &&
          (!isPvP || Boolean(pvpStateLoaded && room?.ownCards && room.status === 'round_active')) && (
          <div className="space-y-2.5">
            {/* Opponent Intel Bar */}
            {isPvP ? (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#11151d]/90 border border-rose-500/30">
                <p className="text-[11px] text-rose-200 font-bold">
                  {!room?.opponentConnected
                    ? lang === 'ar' ? 'إعادة اتصال الخصم...' : 'Reconnecting to opponent...'
                    : room.opponentHasSelected
                    ? lang === 'ar' ? 'اختار الخصم — لم يُكشف اختياره بعد' : 'Opponent selected — choice is still hidden'
                    : lang === 'ar' ? 'بانتظار اختيار الخصم...' : 'Waiting for opponent to choose...'}
                </p>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-slate-300 shrink-0">
                  {room?.opponentConnected
                    ? lang === 'ar' ? 'متصل' : 'ONLINE'
                    : lang === 'ar' ? 'غير متصل' : 'OFFLINE'}
                </span>
              </div>
            ) : (
              <div className="px-3 py-2 rounded-xl bg-[#11151d]/90 border border-purple-500/30 text-center">
                <p className="text-[11px] font-bold text-purple-200">
                  {lang === 'ar'
                    ? 'اختر بطاقة واحدة — والذكاء الاصطناعي يأخذ البطاقة الأخرى!'
                    : 'Pick one card — AI takes the other card!'}
                </p>
              </div>
            )}

            {/* 10-Second Countdown Ring */}
            <div className="flex flex-col items-center justify-center">
              <div
                className={`relative flex items-center justify-center w-16 h-16 ${
                  isUrgent ? 'animate-timer-shake' : ''
                }`}
              >
                <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke={isUrgent ? '#ef4444' : '#22d3ee'}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={213.6}
                    strokeDashoffset={213.6 * (1 - progressPct / 100)}
                    className="transition-all duration-700 ease-linear"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Timer className={`w-3 h-3 ${isUrgent ? 'text-rose-400' : 'text-cyan-300'}`} />
                  <span
                    className={`font-display text-xl font-black leading-none ${
                      isUrgent ? 'text-rose-400' : 'text-white'
                    }`}
                  >
                    {timeLeft}
                  </span>
                </div>
              </div>

              <p className="mt-1 text-[11px] font-bold text-slate-300 text-center">
                {phase === 'waiting_pvp'
                  ? lang === 'ar'
                    ? room?.ownChoice
                      ? 'تم تثبيت اختيارك! بانتظار الخصم...'
                      : 'انتهى الوقت — الخادم يحسم الجولة...'
                    : room?.ownChoice
                    ? 'Locked in! Waiting for opponent...'
                    : 'Time is up — the server is resolving the round...'
                  : lang === 'ar'
                  ? 'اختر بطاقتك قبل انتهاء الوقت!'
                  : 'Choose your card before time runs out!'}
              </p>
            </div>

            {/* Two Choice Cards: Visible vs Hidden */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col">
                <span className="text-[10px] font-extrabold text-cyan-300 text-center mb-1 uppercase tracking-wider">
                  {lang === 'ar' ? 'بطاقة مكشوفة' : 'Visible Card'}
                </span>
                <AnimeCardView
                  card={playerVisible}
                  faceDown={false}
                  compact
                  selected={playerChoice === 'visible'}
                  disabled={phase !== 'selecting'}
                  lang={lang}
                  onClick={() => handleSelect('visible')}
                  className="w-full h-[235px] sm:h-[265px]"
                />
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] font-extrabold text-purple-300 text-center mb-1 uppercase tracking-wider">
                  {lang === 'ar' ? 'بطاقة مخفية ✨' : 'Hidden Card ✨'}
                </span>
                <AnimeCardView
                  card={playerHidden}
                  faceDown={true}
                  compact
                  selected={playerChoice === 'hidden'}
                  disabled={phase !== 'selecting'}
                  lang={lang}
                  onClick={() => handleSelect('hidden')}
                  className="w-full h-[235px] sm:h-[265px]"
                />
              </div>
            </div>
          </div>
        )}

        {/* REVEAL & CLASH PHASES */}
        {(phase === 'pause' || phase === 'flip' || phase === 'stats' || phase === 'clash') &&
          resolution && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {/* Dramatic Phase Banner */}
              <div className="text-center">
                {phase === 'pause' && (
                  <p className="font-display text-sm font-black tracking-widest text-purple-300 animate-pulse">
                    {lang === 'ar' ? 'تثبيت الاختيارات...' : 'LOCKING CHOICES...'}
                  </p>
                )}
                {phase === 'flip' && (
                  <p className="font-display text-base font-black tracking-widest text-cyan-300">
                    {lang === 'ar' ? 'كشف القوة الخفية!' : 'HIDDEN POWER REVEAL!'}
                  </p>
                )}
                {(phase === 'stats' || phase === 'clash') && (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`inline-flex items-center gap-2 px-4 py-1 rounded-full font-display text-sm font-black ${
                      resolution.winner === 'player'
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50'
                        : resolution.winner === 'opponent'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-400/50'
                        : 'bg-amber-500/20 text-amber-300 border border-amber-400/50'
                    }`}
                  >
                    {resolution.winner === 'player'
                      ? lang === 'ar'
                        ? '🏆 فوز بالجولة!'
                        : '🏆 ROUND VICTORY!'
                      : resolution.winner === 'opponent'
                      ? lang === 'ar'
                        ? '💥 خسارة الجولة!'
                        : '💥 ROUND DEFEAT!'
                      : lang === 'ar'
                      ? '⚡ تعادل متكافئ!'
                      : '⚡ CLASH DRAW!'}
                  </motion.div>
                )}
              </div>

              {/* Revealed Cards Side-by-Side */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="flex flex-col">
                  <div className="flex items-center justify-between text-[10px] font-bold mb-1 px-1">
                    <span className="text-cyan-300 truncate">{playerName}</span>
                    {resolution.playerChoice === 'hidden' && (
                      <span className="text-purple-300 shrink-0">HIDDEN</span>
                    )}
                  </div>
                  <AnimeCardView
                    card={resolution.playerCard}
                    faceDown={phase === 'pause' && resolution.playerChoice === 'hidden'}
                    revealBurst={phase === 'flip' && resolution.playerChoice === 'hidden'}
                    compact
                    disabled
                    lang={lang}
                    className="w-full h-[230px] sm:h-[255px]"
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center justify-between text-[10px] font-bold mb-1 px-1">
                    <span className="text-rose-300 truncate max-w-[75%]">{opponentName}</span>
                    {resolution.opponentChoice === 'hidden' && (
                      <span className="text-purple-300 shrink-0">HIDDEN</span>
                    )}
                  </div>
                  <AnimeCardView
                    card={resolution.opponentCard}
                    faceDown={phase === 'pause' && resolution.opponentChoice === 'hidden'}
                    revealBurst={phase === 'flip' && resolution.opponentChoice === 'hidden'}
                    compact
                    disabled
                    lang={lang}
                    className="w-full h-[230px] sm:h-[255px]"
                  />
                </div>
              </div>

              {/* Clash Score Comparison */}
              {phase === 'clash' && (
                <motion.div
                  initial={{ y: 16, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="rounded-2xl bg-[#11151d]/95 border border-white/15 p-3 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-center flex-1">
                      <p className="text-[10px] text-slate-400">
                        {lang === 'ar' ? 'تقييم القوة' : 'Power Rating'}
                      </p>
                      <p className="font-display text-2xl font-black text-cyan-300">
                        {resolution.playerBreakdown.powerRating}
                      </p>
                    </div>

                    <div className="px-3 text-xs font-black text-slate-400">VS</div>

                    <div className="text-center flex-1">
                      <p className="text-[10px] text-slate-400">
                        {lang === 'ar' ? 'تقييم القوة' : 'Power Rating'}
                      </p>
                      <p className="font-display text-2xl font-black text-rose-300">
                        {resolution.opponentBreakdown.powerRating}
                      </p>
                    </div>
                  </div>

                  {/* Actions: Details + Next Round */}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowBreakdownModal(true)}
                      className="px-3 py-3 rounded-xl bg-white/10 text-xs font-bold text-slate-200 active:scale-95"
                    >
                      {lang === 'ar' ? 'تفاصيل الحساب' : 'Math Details'}
                    </button>
                    <button
                      type="button"
                      onClick={handleNextRound}
                      disabled={isPvP && Boolean(room?.meAcknowledged)}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 font-extrabold text-sm text-white shadow-lg shadow-purple-500/30 active:scale-95 disabled:opacity-50"
                    >
                      {isPvP
                        ? room?.meAcknowledged
                          ? lang === 'ar' ? 'بانتظار الخصم...' : 'Waiting for opponent...'
                          : lang === 'ar' ? 'متابعة' : 'Continue'
                        : round >= maxRounds
                        ? lang === 'ar'
                          ? 'عرض النتيجة النهائية'
                          : 'View Final Results'
                        : lang === 'ar'
                        ? 'الجولة التالية'
                        : 'Next Round'}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
      </main>

      {/* === CALCULATION BREAKDOWN MODAL === */}
      <AnimatePresence>
        {showBreakdownModal && resolution && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-end sm:items-center justify-center p-3"
            onClick={() => setShowBreakdownModal(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-[#11151d] border border-purple-500/40 p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400" />
                  {lang === 'ar' ? 'تفاصيل تقييم القوة' : 'Power Rating Details'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowBreakdownModal(false)}
                  className="text-xs text-slate-400 px-2 py-1"
                >
                  ✕
                </button>
              </div>

              <BreakdownTable
                p1={resolution.playerBreakdown}
                p2={resolution.opponentBreakdown}
                p1Name={playerName}
                p2Name={opponentName}
                lang={lang}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const BreakdownTable: React.FC<{
  p1: CombatBreakdown;
  p2: CombatBreakdown;
  p1Name: string;
  p2Name: string;
  lang: 'ar' | 'en';
}> = ({ p1, p2, p1Name, p2Name, lang }) => {
  return (
    <div className="space-y-1.5 text-xs">
      <div className="grid grid-cols-3 text-[11px] font-bold text-slate-400 pb-1 border-b border-white/10">
        <span>{lang === 'ar' ? 'تقييم القوة' : 'Power Rating'}</span>
        <span className="text-center text-cyan-300 truncate">{p1Name}</span>
        <span className="text-center text-rose-300 truncate">{p2Name}</span>
      </div>
      <div className="grid grid-cols-3 py-1 font-black text-lg">
        <span className="text-amber-300">/200</span>
        <span className="text-center font-display text-cyan-300">{p1.powerRating}</span>
        <span className="text-center font-display text-rose-300">{p2.powerRating}</span>
      </div>
    </div>
  );
};

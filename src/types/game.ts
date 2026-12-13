export type Rarity =
  | 'Common'
  | 'Rare'
  | 'Epic'
  | 'Legendary'
  | 'Mythic'
  | 'Secret';

export type ElementType =
  | 'Flame'
  | 'Void'
  | 'Tempest'
  | 'Frost'
  | 'Cyber'
  | 'Celestial'
  | 'Shadow'
  | 'Spirit';

export type AbilityTrigger =
  | 'hidden_ambush'     // Bonus when picked as Hidden Card
  | 'speed_blitz'       // Bonus when Speed > opponent Speed
  | 'tactical_drain'    // Steals power when Intelligence > opponent
  | 'underdog_surge'    // Massive boost when base Power < opponent
  | 'nullify_ability'   // Disables opponent's special ability
  | 'energy_overdrive'  // Multiplies Energy contribution
  | 'iron_fortress'     // Converts Durability into attack power
  | 'critical_master'   // Guarantees or boosts Critical Hit chance
  | 'element_dominance' // Amplifies elemental advantage
  | 'comeback_fury';    // Stronger when trailing in round score

export interface SpecialAbility {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  trigger: AbilityTrigger;
  powerValue: number;
}

export interface CharacterVisual {
  hairColor: string;
  eyeColor: string;
  accentColor: string;
  bgGradient: [string, string];
  archetype: 'katana' | 'mage' | 'cyber' | 'assassin' | 'dragon' | 'celestial' | 'phantom' | 'brawler';
}

export interface AnimeCard {
  id: string;
  name: string;
  nameAr: string;
  title: string;
  titleAr: string;
  anime: string;
  imageUrl: string;
  rarity: Rarity;
  element: ElementType;
  power: number; // Unified rating from 10 to 200
  specialAbility: SpecialAbility;
  visual: CharacterVisual;
}

export type RoundModifierId =
  | 'standard'
  | 'speed_surge'
  | 'mind_games'
  | 'energy_storm'
  | 'iron_clash'
  | 'shadow_veil'
  | 'final_overdrive';

export interface RoundModifier {
  id: RoundModifierId;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  color: string;
}

export interface CombatBreakdown {
  powerRating: number;
}

export interface RoundResolution {
  roundNumber: number;
  modifier: RoundModifier;
  playerChoice: 'visible' | 'hidden';
  opponentChoice: 'visible' | 'hidden';
  playerCard: AnimeCard;
  opponentCard: AnimeCard;
  playerBreakdown: CombatBreakdown;
  opponentBreakdown: CombatBreakdown;
  winner: 'player' | 'opponent' | 'draw';
  seed: string;
}

export type AIDifficulty = 'easy' | 'normal' | 'hard' | 'expert';

export type GameMode =
  | 'ai_easy'
  | 'ai_normal'
  | 'ai_hard'
  | 'ai_expert'
  | 'pvp_friend'
  | 'ranked';

export type MatchOutcome = 'win' | 'loss' | 'draw';

export interface MatchRecord {
  id: string;
  opponentName: string;
  mode: GameMode;
  result: MatchOutcome;
  playerScore: number;
  opponentScore: number;
  xpEarned: number;
  rankDelta: number;
  createdAt: string;
}

export interface PlayerProfile {
  id: string;
  username: string;
  avatarUrl?: string;
  isGuest: boolean;
  xp: number;
  level: number;
  rankPoints: number;
  coins: number;
  wins: number;
  losses: number;
  draws: number;
  winStreak: number;
  bestStreak: number;
  unlockedCards: string[];
  achievements: string[];
  lastDailyClaim: string | null;
  dailyStreak: number;
}

export interface AchievementDef {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  rewardCoins: number;
  rewardXp: number;
  icon: string;
}

export type ScreenType =
  | 'splash'
  | 'auth'
  | 'menu'
  | 'mode_select'
  | 'lobby'
  | 'battle'
  | 'results'
  | 'profile'
  | 'history';

export type MusicTrackId = 'sawano' | 'fukasawa' | 'sagisu';

export type AnimeUniverse =
  | 'Attack on Titan'
  | 'Bleach'
  | 'Dragon Ball'
  | 'Naruto'
  | 'One Piece'
  | 'Solo Leveling'
  | 'Hunter x Hunter'
  | 'Black Clover'
  | 'Demon Slayer';

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  musicTrack: MusicTrackId;
  hapticsEnabled: boolean;
  lang: 'ar' | 'en';
  theme: 'dark' | 'light';
}

export type FriendMatchStatus =
  | 'waiting'
  | 'ready'
  | 'starting'
  | 'round_active'
  | 'round_result'
  | 'finished'
  | 'cancelled'
  | 'aborted';

export interface FriendMatchCardResult {
  cardId: string;
  choice: 'visible' | 'hidden';
  autoSelected: boolean;
  power: number;
}

export interface FriendRoundResult {
  roundNumber: number;
  winnerId: string | null;
  host: FriendMatchCardResult;
  guest: FriendMatchCardResult;
  hostScore: number;
  guestScore: number;
}

export interface FriendMatchReward {
  xpEarned: number;
  rankDelta: number;
  achievements: string[];
}

export type FriendSeasonTier = 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond' | 'master';

export interface FriendSeasonLeaderboardEntry {
  rank: number;
  playerId: string;
  username: string;
  rating: number;
  tier: FriendSeasonTier;
  wins: number;
}

export interface FriendSeasonReward {
  seasonNumber: number;
  tier: FriendSeasonTier;
  coinsAwarded: number;
  title: string;
}

export interface FriendSeasonState {
  seasonNumber: number;
  startsAt: string;
  endsAt: string;
  serverNow: string;
  rating: number;
  tier: FriendSeasonTier;
  rank: number | null;
  wins: number;
  losses: number;
  draws: number;
  gamesPlayed: number;
  leaderboard: FriendSeasonLeaderboardEntry[];
  latestReward: FriendSeasonReward | null;
}

export interface MultiplayerRoomState {
  id: string;
  roomCode: string;
  role: 'host' | 'guest';
  hostId: string;
  guestId: string | null;
  hostName: string;
  guestName: string | null;
  hostAvatarUrl: string | null;
  guestAvatarUrl: string | null;
  status: FriendMatchStatus;
  currentRound: number;
  maxRounds: number;
  hostScore: number;
  guestScore: number;
  stateVersion: number;
  serverNow: string;
  startAt: string | null;
  roundId: string | null;
  roundStartedAt: string | null;
  roundDeadline: string | null;
  resultDeadline: string | null;
  meReady: boolean;
  opponentReady: boolean;
  meConnected: boolean;
  opponentConnected: boolean;
  ownCards: { visibleCardId: string; hiddenCardId: string } | null;
  ownChoice: 'visible' | 'hidden' | null;
  opponentHasSelected: boolean;
  meAcknowledged: boolean;
  opponentAcknowledged: boolean;
  roundResult: FriendRoundResult | null;
  history: FriendRoundResult[];
  winnerId: string | null;
  finishReason: string | null;
  rematchRequestedByMe: boolean;
  rematchRequestedByOpponent: boolean;
  rematchMatchId: string | null;
  reward: FriendMatchReward | null;
}

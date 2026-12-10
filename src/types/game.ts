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
  power: number;        // 40 - 100
  speed: number;        // 40 - 100
  intelligence: number; // 40 - 100
  durability: number;   // 40 - 100
  energy: number;       // 40 - 100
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
  basePower: number;
  speedBonus: number;
  intelligenceBonus: number;
  durabilityBonus: number;
  energyBonus: number;
  elementBonus: number;
  hiddenBonus: number;
  abilityBonus: number;
  abilityActivated: boolean;
  abilityNote: string;
  abilityNoteAr: string;
  modifierBonus: number;
  isCritical: boolean;
  criticalBonus: number;
  isSpecialAttack: boolean;
  specialAttackBonus: number;
  totalScore: number;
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

export interface MatchRecord {
  id: string;
  opponentName: string;
  mode: GameMode;
  result: 'win' | 'loss' | 'draw';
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
  | 'Random'
  | 'Attack on Titan'
  | 'Bleach'
  | 'Dragon Ball'
  | 'Naruto'
  | 'One Piece';

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  musicTrack: MusicTrackId;
  hapticsEnabled: boolean;
  lang: 'ar' | 'en';
}

export interface MultiplayerRoomState {
  id: string;
  roomCode: string;
  hostId: string;
  guestId: string | null;
  hostName: string;
  guestName: string | null;
  status: 'waiting' | 'active' | 'finished';
  currentRound: number;
  maxRounds: number;
  hostScore: number;
  guestScore: number;
  hostVisibleCardId: string;
  hostHiddenCardId: string;
  guestVisibleCardId: string;
  guestHiddenCardId: string;
  modifierId: RoundModifierId;
  hostChoice: 'visible' | 'hidden' | null;
  guestChoice: 'visible' | 'hidden' | null;
  animeFilter?: AnimeUniverse;
  usedCardIds?: string[];
  seed: string;
}

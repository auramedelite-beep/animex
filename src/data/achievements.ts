import { AchievementDef } from '../types/game';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_victory',
    title: 'First Blood',
    titleAr: 'الانتصار الأول',
    description: 'Win your first Anime Clash match.',
    descriptionAr: 'اربح أول مباراة لك في ANIME CLASH.',
    rewardCoins: 0,
    rewardXp: 100,
    icon: '⚔️',
  },
  {
    id: 'hidden_gambler',
    title: 'Master of Mystery',
    titleAr: 'سيد الغموض',
    description: 'Win a match after choosing the Hidden Card.',
    descriptionAr: 'اربح مباراة بعد اختيار البطاقة المخفية.',
    rewardCoins: 0,
    rewardXp: 120,
    icon: '🎴',
  },
  {
    id: 'streak_3',
    title: 'Unstoppable',
    titleAr: 'سلسلة لا تُقهر',
    description: 'Reach a 3-win streak.',
    descriptionAr: 'حقق 3 انتصارات متتالية.',
    rewardCoins: 0,
    rewardXp: 250,
    icon: '🔥',
  },
  {
    id: 'expert_slayer',
    title: 'AI Overlord Slayer',
    titleAr: 'قاهر الذكاء الخارق',
    description: 'Defeat the Expert AI difficulty.',
    descriptionAr: 'اهزم الذكاء الاصطناعي في مستوى Expert.',
    rewardCoins: 0,
    rewardXp: 400,
    icon: '🤖',
  },
  {
    id: 'level_5',
    title: 'Elite Duelist',
    titleAr: 'مبارز النخبة',
    description: 'Reach Player Level 5.',
    descriptionAr: 'صل إلى المستوى 5.',
    rewardCoins: 0,
    rewardXp: 300,
    icon: '👑',
  },
];

export const DAILY_REWARD_XP = [100, 150, 200, 250, 350, 450, 750];

export interface CardPackDef {
  id: string;
  name: string;
  nameAr: string;
  cardsCount: number;
  minRarity: 'Common' | 'Rare' | 'Epic';
  gradient: string;
}

export const CARD_PACKS: CardPackDef[] = [
  {
    id: 'starter_chest',
    name: 'Shadow Capsule',
    nameAr: 'كبسولة الظل',
    cardsCount: 1,
    minRarity: 'Common',
    gradient: 'from-sky-600/30 to-indigo-900/40',
  },
  {
    id: 'neon_chest',
    name: 'Neon Overdrive Pack',
    nameAr: 'حزمة النيون الفائقة',
    cardsCount: 2,
    minRarity: 'Rare',
    gradient: 'from-purple-600/35 to-fuchsia-900/45',
  },
  {
    id: 'mythic_vault',
    name: 'Celestial Vault',
    nameAr: 'خزنة السماء الأسطورية',
    cardsCount: 3,
    minRarity: 'Epic',
    gradient: 'from-amber-500/35 to-rose-900/45',
  },
];

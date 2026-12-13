import {
  AnimeCard,
  CombatBreakdown,
  RoundModifier,
  RoundModifierId,
  RoundResolution,
} from '../types/game';

export const ROUND_MODIFIERS: Record<RoundModifierId, RoundModifier> = {
  standard: {
    id: 'standard',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#3b82f6',
  },
  speed_surge: {
    id: 'speed_surge',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#22d3ee',
  },
  mind_games: {
    id: 'mind_games',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#a855f7',
  },
  energy_storm: {
    id: 'energy_storm',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#f59e0b',
  },
  iron_clash: {
    id: 'iron_clash',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#10b981',
  },
  shadow_veil: {
    id: 'shadow_veil',
    name: 'Power Rating Clash',
    nameAr: 'مواجهة تقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#ec4899',
  },
  final_overdrive: {
    id: 'final_overdrive',
    name: 'Final Power Rating Clash',
    nameAr: 'المواجهة الحاسمة لتقييم القوة',
    description: 'Direct comparison of unified character ratings.',
    descriptionAr: 'مقارنة مباشرة لتقييم القوة الموحد للشخصية.',
    color: '#ef4444',
  },
};

export function getPowerRating(card: AnimeCard): number {
  return card.power;
}

export function pickRoundModifier(roundNumber: number, _seed: string): RoundModifier {
  return roundNumber >= 5 ? ROUND_MODIFIERS.final_overdrive : ROUND_MODIFIERS.standard;
}

function computeSideBreakdown(card: AnimeCard): CombatBreakdown {
  return { powerRating: getPowerRating(card) };
}

export function resolveCombatRound(params: {
  roundNumber: number;
  playerCard: AnimeCard;
  opponentCard: AnimeCard;
  playerChoice: 'visible' | 'hidden';
  opponentChoice: 'visible' | 'hidden';
  playerScore: number;
  opponentScore: number;
  modifier: RoundModifier;
  seed: string;
}): RoundResolution {
  const {
    roundNumber,
    playerCard,
    opponentCard,
    playerChoice,
    opponentChoice,
    modifier,
    seed,
  } = params;

  const playerBreakdown = computeSideBreakdown(playerCard);
  const opponentBreakdown = computeSideBreakdown(opponentCard);

  let winner: 'player' | 'opponent' | 'draw' = 'draw';
  if (playerBreakdown.powerRating > opponentBreakdown.powerRating) {
    winner = 'player';
  } else if (opponentBreakdown.powerRating > playerBreakdown.powerRating) {
    winner = 'opponent';
  }

  return {
    roundNumber,
    modifier,
    playerChoice,
    opponentChoice,
    playerCard,
    opponentCard,
    playerBreakdown,
    opponentBreakdown,
    winner,
    seed,
  };
}

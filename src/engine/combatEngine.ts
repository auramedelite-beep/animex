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
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#3b82f6',
  },
  speed_surge: {
    id: 'speed_surge',
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#22d3ee',
  },
  mind_games: {
    id: 'mind_games',
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#a855f7',
  },
  energy_storm: {
    id: 'energy_storm',
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#f59e0b',
  },
  iron_clash: {
    id: 'iron_clash',
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#10b981',
  },
  shadow_veil: {
    id: 'shadow_veil',
    name: 'Total Power Clash',
    nameAr: 'مواجهة القوة الإجمالية',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#ec4899',
  },
  final_overdrive: {
    id: 'final_overdrive',
    name: 'Final Clash',
    nameAr: 'الجولة الحاسمة',
    description: 'Pure comparison of total character power.',
    descriptionAr: 'مقارنة مباشرة للقوة الإجمالية للشخصية.',
    color: '#ef4444',
  },
};

export function getTotalPower(card: AnimeCard): number {
  return card.power + card.speed + card.intelligence + card.durability + card.energy;
}

export function pickRoundModifier(roundNumber: number, _seed: string): RoundModifier {
  return roundNumber >= 5 ? ROUND_MODIFIERS.final_overdrive : ROUND_MODIFIERS.standard;
}

function computeSideBreakdown(card: AnimeCard): CombatBreakdown {
  const totalScore = getTotalPower(card);
  return {
    basePower: card.power,
    speedBonus: card.speed,
    intelligenceBonus: card.intelligence,
    durabilityBonus: card.durability,
    energyBonus: card.energy,
    elementBonus: 0,
    hiddenBonus: 0,
    abilityBonus: 0,
    abilityActivated: false,
    abilityNote: `Total Power: ${totalScore}`,
    abilityNoteAr: `القوة الإجمالية: ${totalScore}`,
    modifierBonus: 0,
    isCritical: false,
    criticalBonus: 0,
    isSpecialAttack: false,
    specialAttackBonus: 0,
    totalScore,
  };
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
  if (playerBreakdown.totalScore > opponentBreakdown.totalScore) {
    winner = 'player';
  } else if (opponentBreakdown.totalScore > playerBreakdown.totalScore) {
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

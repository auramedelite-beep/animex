import { ANIME_CHARACTERS, ELEMENT_CONFIG } from '../data/characters';
import { AIDifficulty, AnimeCard, AnimeUniverse, RoundModifier } from '../types/game';

function estimateCardValue(
  card: AnimeCard,
  modifier: RoundModifier,
  isTrailing: boolean,
  playerVisibleCard?: AnimeCard
): number {
  let score =
    card.power +
    card.speed * 0.25 +
    card.intelligence * 0.22 +
    card.durability * 0.16 +
    card.energy * 0.22;

  if (modifier.id === 'speed_surge') score += card.speed * 0.25;
  if (modifier.id === 'mind_games') score += card.intelligence * 0.22;
  if (modifier.id === 'energy_storm') score += card.energy * 0.18;
  if (modifier.id === 'iron_clash') score += card.durability * 0.16;

  if (card.specialAbility.trigger === 'comeback_fury' && isTrailing) {
    score += card.specialAbility.powerValue;
  }
  if (card.specialAbility.trigger === 'nullify_ability') {
    score += 14;
  }

  if (playerVisibleCard) {
    if (ELEMENT_CONFIG[card.element].beats === playerVisibleCard.element) {
      score += 12;
    } else if (ELEMENT_CONFIG[playerVisibleCard.element].beats === card.element) {
      score -= 10;
    }
    if (card.speed > playerVisibleCard.speed && card.specialAbility.trigger === 'speed_blitz') {
      score += card.specialAbility.powerValue * 0.7;
    }
    if (
      card.intelligence > playerVisibleCard.intelligence &&
      card.specialAbility.trigger === 'tactical_drain'
    ) {
      score += 12;
    }
  }

  return score;
}

export function chooseAICard(params: {
  difficulty: AIDifficulty;
  aiVisibleCard: AnimeCard;
  playerVisibleCard: AnimeCard;
  modifier: RoundModifier;
  aiScore: number;
  playerScore: number;
}): 'visible' | 'hidden' {
  const { difficulty, aiVisibleCard, playerVisibleCard, modifier, aiScore, playerScore } = params;

  if (difficulty === 'easy') {
    // Easy AI mostly picks visible or makes occasional suboptimal gambles
    return Math.random() < 0.68 ? 'visible' : 'hidden';
  }

  const isTrailing = aiScore < playerScore;

  // Average expected value of a random hidden card + hidden ambush bonus
  const avgPoolScore =
    ANIME_CHARACTERS.reduce((acc, c) => acc + estimateCardValue(c, modifier, isTrailing), 0) /
    ANIME_CHARACTERS.length;

  const hiddenBonus = modifier.id === 'shadow_veil' ? 24 : 12;
  const hiddenExpected = avgPoolScore + hiddenBonus + 4; // +4 for hidden ability upside

  if (difficulty === 'normal') {
    const visibleEst = estimateCardValue(aiVisibleCard, modifier, isTrailing);
    const diff = visibleEst - hiddenExpected;
    if (diff > 8) return 'visible';
    if (diff < -8) return 'hidden';
    return Math.random() < 0.5 ? 'visible' : 'hidden';
  }

  // Hard & Expert analyze the opponent's visible card too
  const visibleEst = estimateCardValue(aiVisibleCard, modifier, isTrailing, playerVisibleCard);

  if (difficulty === 'hard') {
    return visibleEst >= hiddenExpected ? 'visible' : 'hidden';
  }

  // Expert: factors in score pressure (if trailing, more willing to take high-upside hidden risk)
  const riskOffset = isTrailing ? -6 : 4;
  return visibleEst + riskOffset >= hiddenExpected ? 'visible' : 'hidden';
}

export function drawRandomCard(
  excludeIds: string[] = [],
  animeFilter: AnimeUniverse = 'Random'
): AnimeCard {
  const byAnime =
    animeFilter && animeFilter !== 'Random'
      ? ANIME_CHARACTERS.filter((c) => c.anime === animeFilter)
      : ANIME_CHARACTERS;
  const basePool = byAnime.length > 0 ? byAnime : ANIME_CHARACTERS;
  const pool = basePool.filter((c) => !excludeIds.includes(c.id));
  const source = pool.length > 0 ? pool : basePool;
  return source[Math.floor(Math.random() * source.length)];
}

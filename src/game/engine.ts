import type { Difficulty, MatchGroup, RoundAnswer, RoundResult, WordEntry } from '../types';

const ARTICLES = new Set(['le', 'la', 'les', 'un', 'une', 'des', "l'", 'du', 'de', "d'"]);

/** Normalise un texte pour comparer deux réponses malgré accents/majuscules/articles. */
export function normalizeAnswer(raw: string): string {
  const stripped = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // accents
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s'-]/g, '')
    .replace(/\s+/g, ' ');

  const words = stripped.split(' ').filter(Boolean);
  while (words.length > 1 && ARTICLES.has(words[0])) {
    words.shift();
  }
  return words.join(' ');
}

const DIFFICULTY_MULTIPLIER: Record<Difficulty, number> = {
  facile: 0.6,
  moyen: 1,
  difficile: 1.6,
  expert: 2.2,
};

const BASE_POINTS = 10;

function computeGroupPoints(
  groupSize: number,
  totalAnswered: number,
  difficulty: Difficulty
): { points: number; obvious: boolean } {
  const ratio = totalAnswered > 0 ? groupSize / totalAnswered : 0;
  const sizeBonus = 1 + (groupSize - 2) * 0.4;
  let multiplier = DIFFICULTY_MULTIPLIER[difficulty];

  const obvious =
    (difficulty === 'facile' && ratio >= 0.75) ||
    (difficulty === 'moyen' && ratio >= 0.9);

  if (obvious) {
    multiplier *= 0.4;
  } else if (ratio === 1 && (difficulty === 'difficile' || difficulty === 'expert')) {
    multiplier *= 1.3; // resonance parfaite sur un mot corse : bonus
  }

  const points = Math.max(1, Math.round(BASE_POINTS * multiplier * sizeBonus));
  return { points, obvious };
}

/** Regroupe les réponses d'une manche par correspondance et calcule les points. */
export function scoreRound(word: WordEntry, answers: RoundAnswer[]): RoundResult {
  const totalAnswered = answers.filter((a) => normalizeAnswer(a.text).length > 0).length;

  const buckets = new Map<string, RoundAnswer[]>();
  for (const answer of answers) {
    const key = normalizeAnswer(answer.text);
    if (!key) continue;
    const list = buckets.get(key) ?? [];
    list.push(answer);
    buckets.set(key, list);
  }

  const groups: MatchGroup[] = [];
  for (const [normalized, groupAnswers] of buckets.entries()) {
    if (groupAnswers.length < 2) {
      groups.push({ normalized, answers: groupAnswers, pointsPerPlayer: 0, obvious: false });
      continue;
    }
    const { points, obvious } = computeGroupPoints(groupAnswers.length, totalAnswered, word.difficulty);
    groups.push({ normalized, answers: groupAnswers, pointsPerPlayer: points, obvious });
  }

  groups.sort((a, b) => b.answers.length - a.answers.length || b.pointsPerPlayer - a.pointsPerPlayer);

  return { word, answers, groups };
}

export function pointsEarnedByPlayer(result: RoundResult, playerId: string): number {
  for (const group of result.groups) {
    if (group.answers.some((a) => a.playerId === playerId)) {
      return group.pointsPerPlayer;
    }
  }
  return 0;
}

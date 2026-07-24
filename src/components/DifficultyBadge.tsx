import type { Difficulty } from '../types';

const STYLES: Record<Difficulty, string> = {
  facile: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
  moyen: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
  difficile: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
  expert: 'bg-rose-400/15 text-rose-300 border-rose-400/30',
};

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  facile: 'Facile',
  moyen: 'Moyen',
  difficile: 'Difficile',
  expert: 'Expert',
};

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${STYLES[difficulty]}`}
    >
      {DIFFICULTY_LABEL[difficulty]}
    </span>
  );
}

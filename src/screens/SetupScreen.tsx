import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { DifficultyBadge, DIFFICULTY_LABEL } from '../components/DifficultyBadge';
import { useGame } from '../game/GameContext';
import type { Difficulty } from '../types';

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 8;
const ALL_DIFFICULTIES: Difficulty[] = ['facile', 'moyen', 'difficile', 'expert'];
const ROUND_OPTIONS = [5, 8, 12];

export function SetupScreen() {
  const { goTo, startGame } = useGame();
  const [players, setPlayers] = useState<string[]>(['', '', '', '']);
  const [difficultyMix, setDifficultyMix] = useState<Difficulty[]>(['facile', 'moyen', 'difficile']);
  const [totalRounds, setTotalRounds] = useState(8);

  const canAdd = players.length < MAX_PLAYERS;
  const canRemove = players.length > MIN_PLAYERS;
  const canStart = players.length >= MIN_PLAYERS && difficultyMix.length > 0;

  function updateName(index: number, value: string) {
    setPlayers((prev) => prev.map((p, i) => (i === index ? value : p)));
  }

  function addPlayer() {
    if (canAdd) setPlayers((prev) => [...prev, '']);
  }

  function removePlayer(index: number) {
    if (canRemove) setPlayers((prev) => prev.filter((_, i) => i !== index));
  }

  function toggleDifficulty(d: Difficulty) {
    setDifficultyMix((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );
  }

  function handleStart() {
    if (!canStart) return;
    startGame(players, { totalRounds, difficultyMix });
  }

  return (
    <PageShell>
      <h2 className="text-2xl font-bold text-white mb-4">Nouvelle partie</h2>

      <div className="flex-1 overflow-y-auto flex flex-col gap-6">
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-violet-200/80 uppercase tracking-wide">
              Joueurs ({players.length}/{MAX_PLAYERS})
            </h3>
          </div>
          <div className="flex flex-col gap-2">
            {players.map((name, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  value={name}
                  onChange={(e) => updateName(i, e.target.value)}
                  placeholder={`Joueur ${i + 1}`}
                  maxLength={20}
                  className="flex-1 bg-white/5 border border-white/15 rounded-xl px-4 py-3 text-white placeholder:text-violet-300/40 focus:outline-none focus:border-fuchsia-400/60"
                />
                {canRemove && (
                  <button
                    onClick={() => removePlayer(i)}
                    aria-label="Retirer ce joueur"
                    className="text-violet-300/60 hover:text-rose-300 px-2 py-1"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          {canAdd && (
            <button
              onClick={addPlayer}
              className="mt-2 text-sm text-fuchsia-300 hover:text-fuchsia-200 font-medium"
            >
              + Ajouter un joueur
            </button>
          )}
        </section>

        <section>
          <h3 className="text-sm font-semibold text-violet-200/80 uppercase tracking-wide mb-2">
            Difficulté des mots
          </h3>
          <div className="flex flex-wrap gap-2">
            {ALL_DIFFICULTIES.map((d) => {
              const active = difficultyMix.includes(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleDifficulty(d)}
                  className={`transition-opacity ${active ? 'opacity-100' : 'opacity-30'}`}
                >
                  <DifficultyBadge difficulty={d} />
                </button>
              );
            })}
          </div>
          <p className="text-xs text-violet-300/50 mt-2">
            {difficultyMix.length === 0
              ? 'Sélectionne au moins une difficulté.'
              : `Mots tirés parmi : ${difficultyMix.map((d) => DIFFICULTY_LABEL[d]).join(', ')}.`}
          </p>
        </section>

        <section>
          <h3 className="text-sm font-semibold text-violet-200/80 uppercase tracking-wide mb-2">
            Nombre de manches
          </h3>
          <div className="flex gap-2">
            {ROUND_OPTIONS.map((n) => (
              <button
                key={n}
                onClick={() => setTotalRounds(n)}
                className={`flex-1 py-2.5 rounded-xl border font-semibold transition-colors ${
                  totalRounds === n
                    ? 'bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200'
                    : 'bg-white/5 border-white/10 text-violet-200/70'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </section>
      </div>

      <div className="flex flex-col gap-3 pt-6">
        <Button onClick={handleStart} disabled={!canStart}>
          Lancer la partie
        </Button>
        <Button variant="ghost" onClick={() => goTo('home')}>
          Retour
        </Button>
      </div>
    </PageShell>
  );
}

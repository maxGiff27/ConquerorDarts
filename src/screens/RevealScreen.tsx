import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { useGame } from '../game/GameContext';

function playerName(players: { id: string; name: string }[], id: string) {
  return players.find((p) => p.id === id)?.name ?? '?';
}

export function RevealScreen() {
  const { state, continueFromReveal } = useGame();
  const result = state.lastRoundResult!;
  const players = state.players;

  const matched = result.groups.filter((g) => g.answers.length >= 2);
  const singles = result.groups.filter((g) => g.answers.length === 1);

  return (
    <PageShell>
      <div className="text-center mb-4">
        <DifficultyBadge difficulty={result.word.difficulty} />
        <h2 className="text-3xl font-black text-white mt-2">{result.word.word}</h2>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-3">
        {matched.length === 0 && (
          <p className="text-center text-violet-300/60 py-8">
            Personne n'est entré en résonance cette manche...
          </p>
        )}

        {matched.map((group) => (
          <div
            key={group.normalized}
            className={`rounded-2xl p-4 border ${
              group.obvious
                ? 'bg-white/5 border-white/10'
                : 'bg-fuchsia-500/10 border-fuchsia-400/30 shadow-[0_0_20px_rgba(217,70,239,0.15)]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-white capitalize">
                « {group.answers[0].text} »
              </span>
              <span
                className={`font-bold ${group.obvious ? 'text-violet-300/70' : 'text-fuchsia-300'}`}
              >
                +{group.pointsPerPlayer} pts
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.answers.map((a) => (
                <span
                  key={a.playerId}
                  className="text-xs bg-white/10 rounded-full px-2.5 py-1 text-violet-100"
                >
                  {playerName(players, a.playerId)}
                </span>
              ))}
            </div>
            {group.obvious && (
              <p className="text-xs text-violet-300/50 mt-2">Trop évident, peu de points.</p>
            )}
          </div>
        ))}

        {singles.length > 0 && (
          <div className="rounded-2xl p-4 bg-white/[0.03] border border-white/5">
            <p className="text-xs text-violet-300/50 mb-2">Réponses uniques (0 pt)</p>
            <div className="flex flex-col gap-1.5">
              {singles.map((g) => (
                <div key={g.normalized} className="flex justify-between text-sm">
                  <span className="text-violet-100/70">{playerName(players, g.answers[0].playerId)}</span>
                  <span className="text-violet-300/50 italic">« {g.answers[0].text} »</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Button onClick={continueFromReveal} className="mt-6 mb-2">
        Continuer
      </Button>
    </PageShell>
  );
}

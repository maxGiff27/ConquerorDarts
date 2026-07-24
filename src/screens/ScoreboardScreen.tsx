import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { useGame } from '../game/GameContext';

export function ScoreboardScreen() {
  const { state, nextRound } = useGame();
  const ranked = [...state.players].sort((a, b) => b.score - a.score);

  return (
    <PageShell>
      <div className="text-center mb-6">
        <p className="text-violet-300/60 text-sm">
          Fin de la manche {state.roundNumber}/{state.settings.totalRounds}
        </p>
        <h2 className="text-2xl font-bold text-white">Classement</h2>
      </div>

      <div className="flex-1 flex flex-col gap-2 overflow-y-auto">
        {ranked.map((p, i) => (
          <div
            key={p.id}
            className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3"
          >
            <span className="w-6 text-center font-bold text-violet-300/60">{i + 1}</span>
            <span className="flex-1 font-medium text-white">{p.name}</span>
            <span className="font-bold text-fuchsia-300">{p.score} pts</span>
          </div>
        ))}
      </div>

      <Button onClick={nextRound} className="mt-6 mb-2">
        Manche suivante
      </Button>
    </PageShell>
  );
}

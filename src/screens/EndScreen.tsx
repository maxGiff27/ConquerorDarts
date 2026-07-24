import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { useGame } from '../game/GameContext';

const MEDALS = ['🥇', '🥈', '🥉'];

export function EndScreen() {
  const { state, replaySamePlayers, reset } = useGame();
  const ranked = [...state.players].sort((a, b) => b.score - a.score);
  const podium = ranked.slice(0, 3);
  const rest = ranked.slice(3);

  return (
    <PageShell>
      <div className="text-center mb-6">
        <p className="text-violet-300/60 text-sm">Partie terminée</p>
        <h2 className="text-3xl font-black text-white">Podium final</h2>
      </div>

      <div className="flex-1 overflow-y-auto flex flex-col gap-4">
        <div className="flex items-end justify-center gap-3">
          {[podium[1], podium[0], podium[2]].map((p, i) =>
            p ? (
              <div
                key={p.id}
                className={`flex flex-col items-center justify-end rounded-2xl bg-white/5 border border-white/10 px-3 pt-4 ${
                  i === 1 ? 'h-40 pb-3' : i === 0 ? 'h-32 pb-3' : 'h-24 pb-3'
                }`}
                style={{ minWidth: 90 }}
              >
                <span className="text-3xl mb-1">{MEDALS[i === 1 ? 0 : i === 0 ? 1 : 2]}</span>
                <span className="font-semibold text-white text-sm text-center truncate w-full">
                  {p.name}
                </span>
                <span className="text-fuchsia-300 font-bold text-sm">{p.score} pts</span>
              </div>
            ) : null
          )}
        </div>

        {rest.length > 0 && (
          <div className="flex flex-col gap-2">
            {rest.map((p, i) => (
              <div
                key={p.id}
                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3"
              >
                <span className="w-6 text-center font-bold text-violet-300/60">{i + 4}</span>
                <span className="flex-1 font-medium text-white">{p.name}</span>
                <span className="font-bold text-fuchsia-300">{p.score} pts</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 mt-6 mb-2">
        <Button onClick={replaySamePlayers}>Rejouer (mêmes joueurs)</Button>
        <Button variant="secondary" onClick={reset}>
          Nouvelle partie
        </Button>
      </div>
    </PageShell>
  );
}

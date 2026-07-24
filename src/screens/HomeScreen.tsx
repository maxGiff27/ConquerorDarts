import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { Ripple } from '../components/Ripple';
import { useGame } from '../game/GameContext';

export function HomeScreen() {
  const { goTo } = useGame();

  return (
    <PageShell>
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-2">
        <Ripple />
        <h1 className="mt-4 text-5xl font-black tracking-tight bg-gradient-to-br from-violet-200 via-fuchsia-200 to-violet-300 bg-clip-text text-transparent">
          Résonance
        </h1>
        <p className="text-violet-200/70 max-w-xs">
          Un mot. Chacun répond seul. Les esprits qui vibrent à l'unisson marquent des points —
          surtout quand personne ne s'y attendait.
        </p>
      </div>

      <div className="flex flex-col gap-3 pb-4">
        <Button onClick={() => goTo('setup')}>Nouvelle partie</Button>
        <Button variant="secondary" onClick={() => goTo('rules')}>
          Règles du jeu
        </Button>
        <p className="text-xs text-violet-300/50 mt-1">3 à 8 joueurs · un seul appareil</p>
      </div>
    </PageShell>
  );
}

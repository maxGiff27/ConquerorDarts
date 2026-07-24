import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { WaveBars } from '../components/Ripple';
import { useGame } from '../game/GameContext';

export function PassDeviceScreen() {
  const { state, confirmPass } = useGame();
  const player = state.players[state.currentPlayerIndex];

  return (
    <PageShell>
      <div className="flex justify-between items-center text-xs text-violet-300/60 mb-8">
        <span>
          Manche {state.roundNumber}/{state.settings.totalRounds}
        </span>
        <span>
          Joueur {state.currentPlayerIndex + 1}/{state.players.length}
        </span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-6">
        <WaveBars />
        <div>
          <p className="text-violet-200/60 mb-2">Passe l'appareil à</p>
          <h2 className="text-4xl font-black text-white">{player?.name}</h2>
        </div>
        <p className="text-sm text-violet-300/50 max-w-xs">
          Les autres regardent ailleurs ! Personne ne doit voir ta réponse.
        </p>
      </div>

      <Button onClick={confirmPass} className="mb-4">
        C'est à moi, je suis prêt(e)
      </Button>
    </PageShell>
  );
}

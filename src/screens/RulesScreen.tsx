import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { useGame } from '../game/GameContext';

const STEPS = [
  {
    title: '1. Un mot apparaît',
    text: "À chaque manche, un mot s'affiche (ex: « Nostalgie »). Tout le monde va y répondre par le premier mot ou la courte expression qui lui vient en tête.",
  },
  {
    title: '2. Chacun répond en secret',
    text: "L'appareil circule. Chaque joueur, à son tour, écrit sa réponse sans voir celle des autres, puis passe l'appareil au suivant.",
  },
  {
    title: '3. Place à la résonance',
    text: 'Une fois tout le monde passé, les réponses sont révélées ensemble. Si plusieurs joueurs ont écrit la même chose, ils entrent en résonance.',
  },
  {
    title: '4. Le score récompense la surprise',
    text: "Matcher sur un mot facile et évident rapporte peu : c'était prévisible. Matcher sur un mot rare ou abstrait rapporte gros : vous étiez vraiment sur la même longueur d'onde.",
  },
];

export function RulesScreen() {
  const { goTo } = useGame();

  return (
    <PageShell>
      <h2 className="text-2xl font-bold text-white mb-1">Règles du jeu</h2>
      <p className="text-violet-200/60 text-sm mb-6">3 à 8 joueurs · un appareil qui circule</p>

      <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
        {STEPS.map((step) => (
          <div key={step.title} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <h3 className="font-semibold text-fuchsia-200 mb-1">{step.title}</h3>
            <p className="text-sm text-violet-100/80 leading-relaxed">{step.text}</p>
          </div>
        ))}
        <div className="bg-violet-500/10 border border-violet-400/20 rounded-2xl p-4">
          <h3 className="font-semibold text-violet-200 mb-1">Difficulté des mots</h3>
          <p className="text-sm text-violet-100/80 leading-relaxed">
            Facile → tout le monde pense pareil, peu de points. Moyen, Difficile, Expert → plus le
            mot est abstrait, plus une résonance vaut cher. Un match parfait sur un mot Expert peut
            rapporter le jackpot.
          </p>
        </div>
      </div>

      <Button variant="secondary" className="mt-6" onClick={() => goTo('home')}>
        Retour
      </Button>
    </PageShell>
  );
}

import { useState } from 'react';
import { PageShell } from '../components/PageShell';
import { Button } from '../components/Button';
import { DifficultyBadge } from '../components/DifficultyBadge';
import { useGame } from '../game/GameContext';

export function AnswerScreen() {
  const { state, submitAnswer } = useGame();
  const [text, setText] = useState('');
  const player = state.players[state.currentPlayerIndex];
  const word = state.currentWord!;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    submitAnswer(text);
    setText('');
  }

  return (
    <PageShell>
      <div className="flex justify-between items-center text-xs text-violet-300/60 mb-8">
        <span>
          Manche {state.roundNumber}/{state.settings.totalRounds}
        </span>
        <span className="font-medium text-fuchsia-200">{player?.name}</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center text-center gap-5">
        <DifficultyBadge difficulty={word.difficulty} />
        <h2 className="text-5xl font-black text-white leading-tight">{word.word}</h2>
        <p className="text-violet-200/60 max-w-xs">
          Quel est le premier mot ou la courte expression qui te vient en tête ?
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 pb-4">
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ta réponse..."
          maxLength={40}
          className="bg-white/5 border border-white/15 rounded-2xl px-4 py-4 text-center text-lg text-white placeholder:text-violet-300/40 focus:outline-none focus:border-fuchsia-400/60"
        />
        <Button type="submit" disabled={!text.trim()}>
          Valider ma réponse
        </Button>
      </form>
    </PageShell>
  );
}

import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { Difficulty, GameSettings, GameState, Player, Screen } from '../types';
import { pickWord } from '../data/words';
import { scoreRound, pointsEarnedByPlayer } from './engine';

const DEFAULT_SETTINGS: GameSettings = {
  totalRounds: 8,
  difficultyMix: ['facile', 'moyen', 'difficile'],
};

const initialState: GameState = {
  screen: 'home',
  players: [],
  settings: DEFAULT_SETTINGS,
  roundNumber: 0,
  currentWord: null,
  currentAnswers: [],
  currentPlayerIndex: 0,
  usedWords: [],
  history: [],
  lastRoundResult: null,
};

type Action =
  | { type: 'GO_TO'; screen: Screen }
  | { type: 'START_GAME'; players: string[]; settings: GameSettings }
  | { type: 'CONFIRM_PASS' }
  | { type: 'SUBMIT_ANSWER'; text: string }
  | { type: 'CONTINUE_FROM_REVEAL' }
  | { type: 'NEXT_ROUND' }
  | { type: 'REPLAY_SAME_PLAYERS' }
  | { type: 'RESET' };

function startRound(state: GameState, roundNumber: number): GameState {
  const word = pickWord(state.usedWords, state.settings.difficultyMix);
  return {
    ...state,
    roundNumber,
    currentWord: word,
    usedWords: [...state.usedWords, word.word],
    currentAnswers: [],
    currentPlayerIndex: 0,
    screen: 'pass',
  };
}

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'GO_TO':
      return { ...state, screen: action.screen };

    case 'START_GAME': {
      const players: Player[] = action.players.map((name, i) => ({
        id: `p${i}-${Date.now()}`,
        name: name.trim() || `Joueur ${i + 1}`,
        score: 0,
      }));
      const base: GameState = {
        ...initialState,
        players,
        settings: action.settings,
        usedWords: [],
      };
      return startRound(base, 1);
    }

    case 'CONFIRM_PASS':
      return { ...state, screen: 'answer' };

    case 'SUBMIT_ANSWER': {
      const currentPlayer = state.players[state.currentPlayerIndex];
      const newAnswers = [...state.currentAnswers, { playerId: currentPlayer.id, text: action.text }];

      if (state.currentPlayerIndex + 1 < state.players.length) {
        return {
          ...state,
          currentAnswers: newAnswers,
          currentPlayerIndex: state.currentPlayerIndex + 1,
          screen: 'pass',
        };
      }

      const result = scoreRound(state.currentWord!, newAnswers);
      const players = state.players.map((p) => ({
        ...p,
        score: p.score + pointsEarnedByPlayer(result, p.id),
      }));

      return {
        ...state,
        players,
        currentAnswers: newAnswers,
        history: [...state.history, result],
        lastRoundResult: result,
        screen: 'reveal',
      };
    }

    case 'CONTINUE_FROM_REVEAL': {
      const isLast = state.roundNumber >= state.settings.totalRounds;
      return { ...state, screen: isLast ? 'end' : 'scoreboard' };
    }

    case 'NEXT_ROUND':
      return startRound(state, state.roundNumber + 1);

    case 'REPLAY_SAME_PLAYERS': {
      const resetPlayers = state.players.map((p) => ({ ...p, score: 0 }));
      const base: GameState = {
        ...initialState,
        players: resetPlayers,
        settings: state.settings,
      };
      return startRound(base, 1);
    }

    case 'RESET':
      return initialState;

    default:
      return state;
  }
}

interface GameContextValue {
  state: GameState;
  goTo: (screen: Screen) => void;
  startGame: (players: string[], settings: GameSettings) => void;
  confirmPass: () => void;
  submitAnswer: (text: string) => void;
  continueFromReveal: () => void;
  nextRound: () => void;
  replaySamePlayers: () => void;
  reset: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value: GameContextValue = {
    state,
    goTo: (screen) => dispatch({ type: 'GO_TO', screen }),
    startGame: (players, settings) => dispatch({ type: 'START_GAME', players, settings }),
    confirmPass: () => dispatch({ type: 'CONFIRM_PASS' }),
    submitAnswer: (text) => dispatch({ type: 'SUBMIT_ANSWER', text }),
    continueFromReveal: () => dispatch({ type: 'CONTINUE_FROM_REVEAL' }),
    nextRound: () => dispatch({ type: 'NEXT_ROUND' }),
    replaySamePlayers: () => dispatch({ type: 'REPLAY_SAME_PLAYERS' }),
    reset: () => dispatch({ type: 'RESET' }),
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}

export type { Difficulty };

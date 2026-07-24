export type Difficulty = 'facile' | 'moyen' | 'difficile' | 'expert';

export interface WordEntry {
  word: string;
  difficulty: Difficulty;
  category: string;
}

export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface RoundAnswer {
  playerId: string;
  text: string;
}

export interface MatchGroup {
  normalized: string;
  answers: RoundAnswer[];
  pointsPerPlayer: number;
  obvious: boolean;
}

export interface RoundResult {
  word: WordEntry;
  answers: RoundAnswer[];
  groups: MatchGroup[];
}

export type Screen =
  | 'home'
  | 'rules'
  | 'setup'
  | 'pass'
  | 'answer'
  | 'reveal'
  | 'scoreboard'
  | 'end';

export interface GameSettings {
  totalRounds: number;
  difficultyMix: Difficulty[];
}

export interface GameState {
  screen: Screen;
  players: Player[];
  settings: GameSettings;
  roundNumber: number;
  currentWord: WordEntry | null;
  currentAnswers: RoundAnswer[];
  currentPlayerIndex: number;
  usedWords: string[];
  history: RoundResult[];
  lastRoundResult: RoundResult | null;
}

export type Difficulty = 'easy' | 'medium' | 'hard' | 'insane';
export type GameMode = 'classic' | 'scrambled' | 'endless';
export type Screen = 'menu' | 'tutorial' | 'mode_select' | 'difficulty_select' | 'game' | 'game_over' | 'victory' | 'stats';

export interface DifficultyConfig {
  label: string;
  description: string;
  minWordLen: number;
  maxWordLen: number;
  // Time multiplier per "cost unit" of typing (seconds per cost)
  timePerCost: number;
  // Extra flat buffer in seconds added on top of minimum
  bufferSeconds: number;
  scoreMultiplier: number;
  color: string;
}

export interface ModeConfig {
  label: string;
  description: string;
  icon: string;
}

export interface GameState {
  screen: Screen;
  mode: GameMode | null;
  difficulty: Difficulty | null;
  level: number;
  totalLevels: number;
  targetWord: string;
  typedLetters: string[];
  timeLeft: number;
  totalTime: number;
  score: number;
  isAnimating: boolean;
  animationType: 'correct' | 'wrong' | 'complete' | null;
  pressedKey: 'a' | 's' | 'd' | null;
  gameOverReason: 'timeout' | 'complete' | null;
}
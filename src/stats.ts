import type { Difficulty, GameMode } from './types';

export interface GameRecord {
  date: number;           // timestamp
  mode: GameMode;
  difficulty: Difficulty;
  score: number;
  levelsCleared: number;
  won: boolean;           // false for endless (no win state) or timeout
}

export interface ModeStats {
  totalLevelsCleared: number;
  totalScore: number;
  gamesPlayed: number;
  gamesWon: number;       // only meaningful for classic/scrambled
}

export interface HighScores {
  [key: string]: number;  // key = `${mode}:${difficulty}`
}

export interface StatsData {
  records: GameRecord[];
  modeStats: Record<string, ModeStats>;  // key = `${mode}:${difficulty}`
  highScores: HighScores;
  version: number;
}

const STORAGE_KEY = 'asd_game_stats';
const CURRENT_VERSION = 1;

function emptyModeStats(): ModeStats {
  return { totalLevelsCleared: 0, totalScore: 0, gamesPlayed: 0, gamesWon: 0 };
}

export function loadStats(): StatsData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyStats();
    const parsed = JSON.parse(raw) as StatsData;
    if (parsed.version !== CURRENT_VERSION) return emptyStats();
    return parsed;
  } catch {
    return emptyStats();
  }
}

function emptyStats(): StatsData {
  return { records: [], modeStats: {}, highScores: {}, version: CURRENT_VERSION };
}

function saveStats(data: StatsData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    console.warn('Failed to save stats');
  }
}

export function resetStats(): void {
  localStorage.removeItem(STORAGE_KEY);
}

function key(mode: GameMode, difficulty: Difficulty): string {
  return `${mode}:${difficulty}`;
}

/**
 * Record a completed game. Returns whether a new high score was set.
 */
export function recordGame(record: GameRecord): boolean {
  const data = loadStats();
  const k = key(record.mode, record.difficulty);

  // Update aggregate stats
  if (!data.modeStats[k]) data.modeStats[k] = emptyModeStats();
  const s = data.modeStats[k];
  s.totalLevelsCleared += record.levelsCleared;
  s.totalScore += record.score;
  s.gamesPlayed += 1;
  if (record.won) s.gamesWon += 1;

  // Check high score
  const prev = data.highScores[k] ?? 0;
  const isNewHighScore = record.score > prev;
  if (isNewHighScore) data.highScores[k] = record.score;

  // Append to history (keep last 100 per key)
  data.records.push(record);
  // Trim to last 200 total records
  if (data.records.length > 200) data.records = data.records.slice(-200);

  saveStats(data);
  return isNewHighScore;
}

export function getHighScore(mode: GameMode, difficulty: Difficulty): number {
  const data = loadStats();
  return data.highScores[key(mode, difficulty)] ?? 0;
}

export function getStats(mode: GameMode, difficulty: Difficulty): ModeStats {
  const data = loadStats();
  return data.modeStats[key(mode, difficulty)] ?? emptyModeStats();
}

export function getRecords(mode: GameMode, difficulty: Difficulty): GameRecord[] {
  const data = loadStats();
  return data.records
    .filter(r => r.mode === mode && r.difficulty === difficulty)
    .slice()
    .reverse(); // most recent first
}

export function getWinPct(mode: GameMode, difficulty: Difficulty): number | null {
  if (mode === 'endless') return null;
  const s = getStats(mode, difficulty);
  if (s.gamesPlayed === 0) return null;
  return Math.round((s.gamesWon / s.gamesPlayed) * 100);
}
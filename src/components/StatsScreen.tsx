import { useState, useEffect } from 'react';
import type { Difficulty, GameMode } from '../types';
import { getStats, getRecords, getHighScore, getWinPct, resetStats, loadStats } from '../stats';
import { DIFFICULTY_CONFIGS } from '../gameLogic';
import { sound } from '../sound';

interface Props {
  onBack: () => void;
}

const MODES: GameMode[] = ['classic', 'scrambled', 'endless'];
const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'insane'];

const MODE_LABELS: Record<GameMode, string> = {
  classic: 'CLASSIC',
  scrambled: 'SCRAMBLED',
  endless: 'ENDLESS',
};

const MODE_ICONS: Record<GameMode, string> = {
  classic: '◈',
  scrambled: '♠',
  endless: '∞',
};

function formatDate(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) +
    ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
}

function StatBox({ label, value, color }: { label: string; value: string | number; color?: string }) {
  return (
    <div className="flex flex-col items-center justify-center border px-3 py-2 min-w-16"
      style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}>
      <div className="text-sm font-mono opacity-40 mb-0.5" style={{ color: 'var(--green)' }}>{label}</div>
      <div className="font-orbitron font-bold text-base" style={{ color: color || 'var(--green)' }}>{value}</div>
    </div>
  );
}

function DifficultyPanel({ mode, difficulty }: { mode: GameMode; difficulty: Difficulty }) {
  const cfg = DIFFICULTY_CONFIGS[difficulty];
  const stats = getStats(mode, difficulty);
  const highScore = getHighScore(mode, difficulty);
  const winPct = getWinPct(mode, difficulty);
  const records = getRecords(mode, difficulty);
  const hasData = stats.gamesPlayed > 0;

  return (
    <div className="border p-4 animate-slide-up flex flex-col min-h-0 flex-1" style={{ borderColor: cfg.color + '40', background: 'var(--panel)' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <div className="font-orbitron font-bold text-sm" style={{ color: cfg.color, textShadow: `0 0 8px ${cfg.color}` }}>
          {cfg.label}
        </div>
        {highScore > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono opacity-50" style={{ color: 'var(--green)' }}>BEST</span>
            <span className="font-orbitron font-bold text-sm" style={{ color: cfg.color }}>
              {highScore.toString().padStart(6, '0')}
            </span>
          </div>
        )}
      </div>

      {!hasData ? (
        <div className="text-xs font-mono opacity-30 py-2" style={{ color: 'var(--green)' }}>
          No games played yet
        </div>
      ) : (
        <>
          <div className="flex gap-2 mb-4 flex-wrap flex-shrink-0">
            <StatBox label="PLAYED" value={stats.gamesPlayed} />
            {mode !== 'endless' && <StatBox label="WON" value={stats.gamesWon} color={cfg.color} />}
            {winPct !== null && (
              <StatBox label="WIN %" value={`${winPct}%`} color={winPct >= 50 ? 'var(--green)' : '#ff7800'} />
            )}
            <StatBox label="LEVELS" value={stats.totalLevelsCleared} />
            <StatBox label="TOTAL SCORE" value={stats.totalScore.toLocaleString()} color={cfg.color} />
          </div>

          <div className="flex flex-col min-h-0 flex-1">
            <div className="text-xs font-mono opacity-40 mb-2 tracking-widest flex-shrink-0" style={{ color: 'var(--green)' }}>
              PREVIOUS GAMES
            </div>
            <div className="stats-scroll overflow-y-auto pr-1 flex-1" style={{
              scrollbarWidth: 'none',
            }}>
              {records.slice(0, 15).map((r, i) => (
                <div key={i} className="flex items-center justify-between text-md font-mono px-2 py-1"
                  style={{ background: i % 2 === 0 ? 'rgba(57,255,20,0.03)' : 'transparent' }}>
                  <div className="opacity-40" style={{ color: 'var(--green)' }}>{formatDate(r.date)}</div>
                  <div className="flex items-center gap-3">
                    <span className="opacity-60" style={{ color: 'var(--green)' }}>LVL {r.levelsCleared}</span>
                    <span style={{ color: r.won ? 'var(--green)' : '#ff7800' }}>{r.won ? 'WIN' : 'FAIL'}</span>
                    <span className="font-bold" style={{ color: cfg.color }}>{r.score.toString().padStart(6, '0')}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

const scrollbarStyles = `
  .stats-scroll::-webkit-scrollbar { display: none; }
`;

export default function StatsScreen({ onBack }: Props) {
  const [activeMode, setActiveMode] = useState<GameMode>('classic');
  const [activeDiff, setActiveDiff] = useState<Difficulty>('easy');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [tick, setTick] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setTimeout(() => setLoaded(true), 50); }, []);

  const data = loadStats();
  const totalGames = data.records.length;
  const totalScore = data.records.reduce((s, r) => s + r.score, 0);

  const handleReset = () => {
    resetStats();
    setShowResetConfirm(false);
    setTick(n => n + 1);
    sound.playSfx('menu_select');
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-start overflow-hidden py-6 px-4"
      style={{ background: 'var(--bg)' }}>
      <style>{scrollbarStyles}</style>

      <div className={`w-full max-w-lg flex flex-col min-h-0 flex-1 transition-all duration-500 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-shrink-0">
          <button onClick={() => { sound.playSfx('menu_select'); onBack(); }}
            className="font-orbitron text-sm font-bold opacity-50 hover:opacity-90 transition-opacity"
            style={{ color: 'var(--green)' }}>
            ← BACK
          </button>
          <div className="font-orbitron font-black text-2xl glow-green" style={{ color: 'var(--green)' }}>
            STATS
          </div>
          <button
            onClick={() => { sound.playSfx('menu_select'); setShowResetConfirm(true); }}
            className="font-orbitron text-xs font-bold opacity-30 hover:opacity-70 transition-opacity"
            style={{ color: '#ff3131' }}>
            RESET
          </button>
        </div>

        {/* Global summary */}
        <div className="border px-4 py-2 mb-5 flex gap-4 items-center flex-shrink-0"
          style={{ borderColor: 'var(--border)', background: 'var(--panel)' }}>
          <div className="text-sm font-mono" style={{ color: 'var(--text-dim)' }}>
            ALL TIME:
          </div>
          <div className="text-sm font-mono" style={{ color: 'var(--green)' }}>
            {totalGames} games
          </div>
          <div className="opacity-30" style={{ color: 'var(--green)' }}>|</div>
          <div className="text-sm font-mono" style={{ color: 'var(--green)' }}>
            {totalScore.toLocaleString()} pts
          </div>
        </div>

        {/* Mode tabs */}
        <div className="flex border-b mb-4 flex-shrink-0" style={{ borderColor: 'var(--border)' }}>
          {MODES.map(m => (
            <button key={m}
              onClick={() => { sound.playSfx('menu_select'); setActiveMode(m); }}
              className="flex-1 py-2 flex items-center justify-center gap-1.5 font-orbitron font-bold text-xs tracking-wider transition-all"
              style={{
                color: activeMode === m ? 'var(--green)' : 'var(--text-dim)',
                borderBottom: activeMode === m ? '2px solid var(--green)' : '2px solid transparent',
                background: activeMode === m ? 'rgba(57,255,20,0.05)' : 'transparent',
              }}>
              <span>{MODE_ICONS[m]}</span>
              <span>{MODE_LABELS[m]}</span>
            </button>
          ))}
        </div>

        {/* Difficulty subtabs */}
        <div className="flex gap-1 mb-3 flex-shrink-0">
          {DIFFICULTIES.map(d => {
            const cfg = DIFFICULTY_CONFIGS[d];
            return (
              <button key={d}
                onClick={() => { sound.playSfx('menu_select'); setActiveDiff(d); }}
                className="flex-1 py-1.5 font-orbitron font-bold text-xs tracking-wider border transition-all"
                style={{
                  borderColor: activeDiff === d ? cfg.color : cfg.color + '30',
                  color: activeDiff === d ? cfg.color : cfg.color + '60',
                  background: activeDiff === d ? cfg.color + '15' : 'transparent',
                  boxShadow: activeDiff === d ? `0 0 10px ${cfg.color}33` : 'none',
                }}>
                {cfg.label}
              </button>
            );
          })}
        </div>

        {/* Panel — flex-1 so it fills remaining height */}
        <DifficultyPanel key={`${activeMode}-${activeDiff}-${tick}`} mode={activeMode} difficulty={activeDiff} />

        {/* Back button at bottom */}
        <button onClick={() => { sound.playSfx('menu_select'); onBack(); }}
          className="w-full mt-4 py-2 border font-orbitron text-sm font-bold tracking-wider transition-all hover:scale-105 flex-shrink-0"
          style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--green)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
          ← BACK
        </button>

      </div>

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 flex items-center justify-center z-50"
          style={{ background: 'rgba(0,0,0,0.85)' }}>
          <div className="border-2 p-8 max-w-sm w-full mx-4 animate-slide-up"
            style={{ borderColor: '#ff3131', background: 'var(--panel)', boxShadow: '0 0 40px rgba(255,49,49,0.3)' }}>
            <div className="font-orbitron font-black text-xl mb-2 text-center glow-red" style={{ color: '#ff3131' }}>
              RESET STATS?
            </div>
            <div className="text-sm font-mono opacity-60 text-center mb-6" style={{ color: 'var(--green)' }}>
              This will permanently delete all your stats, history, and high scores. This cannot be undone.
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => { sound.playSfx('menu_select'); setShowResetConfirm(false); }}
                className="flex-1 py-3 border font-orbitron font-bold text-sm tracking-wider transition-all"
                style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--green)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
                CANCEL
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-3 border-2 font-orbitron font-bold text-sm tracking-wider transition-all"
                style={{ borderColor: '#ff3131', color: '#ff3131', background: 'transparent' }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,49,49,0.15)'; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                RESET
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
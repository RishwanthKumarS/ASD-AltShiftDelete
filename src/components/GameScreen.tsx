import { useMemo } from 'react';
import type { Difficulty, GameMode } from '../types';
import { sound } from '../sound';

interface Props {
  level: number;
  totalLevels: number | null;
  targetWord: string;
  typedLetters: string[];
  timeLeft: number;
  totalTime: number;
  score: number;
  pressedKey: 'a' | 's' | 'd' | null;
  wordAnimation: 'correct' | 'wrong' | 'idle';
  levelTransition: boolean;
  difficulty: Difficulty;
  mode: GameMode;
  diffColor: string;
  nextLevel: number;
  onMenu: () => void;
}

function KeyDisplay({ letter, active, color }: { letter: string; active: boolean; color?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center border-2 font-mono font-black select-none transition-all duration-75 ${active ? 'animate-key-press' : ''}`}
      style={{
        width: 64, height: 64,
        borderColor: active ? (color || 'var(--green)') : 'var(--border)',
        color: active ? (color || 'var(--green)') : 'var(--text-dim)',
        background: active ? `rgba(57,255,20,0.15)` : 'var(--panel)',
        boxShadow: active ? `0 0 24px ${color || 'var(--green)'}88` : 'none',
        fontSize: 22,
      }}
    >
      {letter}
    </div>
  );
}

export default function GameScreen({
  level, totalLevels, targetWord, typedLetters, timeLeft, totalTime,
  score, pressedKey, levelTransition, difficulty, mode, diffColor, nextLevel, onMenu,
}: Props) {
  const timerPct = totalTime > 0 ? (timeLeft / totalTime) : 1;
  const isLow = timerPct < 0.25;
  const isCritical = timerPct < 0.1;

  const timerColor = isCritical ? '#ff3131' : isLow ? '#ff7800' : 'var(--green)';

  // Compare typed vs target for coloring
  const letterStates = useMemo(() => {
    return targetWord.split('').map((ch, i) => {
      if (i >= typedLetters.length) return 'pending';
      if (typedLetters[i] === ch) return 'correct';
      return 'wrong';
    });
  }, [targetWord, typedLetters]);

  return (
    <div className="w-full h-full flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-4">
          <button
            onClick={() => { sound.playSfx('menu_select'); onMenu(); }}
            className="text-md font-mono opacity-70 hover:opacity-80 transition-opacity"
            style={{ color: 'var(--green)' }}
          >
            ← MENU
          </button>
          <div className="text-sm font-mono opacity-70" style={{ color: 'var(--green)' }}>
            <span style={{ color: diffColor }}>{difficulty.toUpperCase()}</span>
            {' / '}
            <span>{mode.toUpperCase()}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <div className="text-xs font-mono opacity-40" style={{ color: 'var(--green)' }}>LEVEL</div>
            <div className="font-orbitron font-bold text-sm" style={{ color: 'var(--green)' }}>
              {level}{totalLevels ? `/${totalLevels}` : ''}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs font-mono opacity-40" style={{ color: 'var(--green)' }}>SCORE</div>
            <div className="font-orbitron font-bold text-md glow-green" style={{ color: 'var(--green)' }}>
              {score.toString().padStart(6, '0')}
            </div>
          </div>
        </div>
      </div>

      {/* Timer bar */}
      <div className="h-1 w-full" style={{ background: 'var(--border)' }}>
        <div
          className="h-full transition-all duration-100"
          style={{
            width: `${timerPct * 100}%`,
            background: timerColor,
            boxShadow: `0 0 8px ${timerColor}`,
          }}
        />
      </div>

      {/* Main game area */}
      <div className="flex-1 flex flex-col items-center justify-center gap-8 px-6">

        {/* Timer */}
        {targetWord.length > 0 && (
          <div className={`text-center ${isCritical ? 'animate-timer-pulse' : ''}`}>
            <div className="font-mono font-black text-5xl tabular-nums"
              style={{ color: timerColor, textShadow: `0 0 20px ${timerColor}, 0 0 40px ${timerColor}44` }}>
              {timeLeft.toFixed(1)}
            </div>
            <div className="text-sm font-mono opacity-40 mt-1" style={{ color: 'var(--green)' }}>SECONDS</div>
          </div>
        )}

        {/* Target word display */}
        {targetWord.length > 0 && (
          <div className="flex flex-col items-center gap-2" key={`${level}-${targetWord}`}>

            {levelTransition ? (
              <div className="flex flex-col items-center gap-3">
                <div className="font-orbitron font-black text-4xl tracking-widest animate-level-complete glow-green" style={{ color: 'var(--green)' }}>
                  ✓ CORRECT!
                </div>
                <div
                  className="font-orbitron font-bold text-3xl tracking-widest"
                  style={{
                    color: 'var(--amber)',
                    textShadow: '0 0 12px var(--amber)',
                    animation: 'slideUp 0.35s ease-out 0.3s both',
                  }}
                >
                  LEVEL {nextLevel}
                </div>
              </div>
              ) : (
                <div className="flex gap-2 flex-wrap justify-center">
                  {targetWord.split('').map((ch, i) => {
                    const state = letterStates[i];
                    const color = state === 'correct' ? 'var(--green)' : state === 'wrong' ? '#ff3131' : 'var(--amber)';
                    const bg = state === 'correct' ? 'rgba(57,255,20,0.08)' : state === 'wrong' ? 'rgba(255,49,49,0.1)' : 'var(--panel)';
                    const borderC = state === 'correct' ? 'var(--green)' : state === 'wrong' ? '#ff3131' : 'var(--border)';
                    return (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div
                          className="w-12 h-14 flex items-center justify-center border-2 font-orbitron font-black text-3xl transition-all duration-100"
                          style={{ borderColor: borderC, color, background: bg,
                            boxShadow: state !== 'pending' ? `0 0 10px ${color}44` : 'none' }}
                        >
                          {ch}
                        </div>
                        {/* Typed letter below */}
                        <div className="w-12 h-10 flex items-center justify-center border font-mono text-3xl"
                          style={{
                            borderColor: i < typedLetters.length ? borderC : 'var(--border)',
                            color: i < typedLetters.length ? color : 'var(--text-dim)',
                            background: 'var(--panel)',
                          }}>
                          {i < typedLetters.length ? typedLetters[i] : (i === typedLetters.length ? <span className="animate-blink text-xs">_</span> : '')}
                        </div>
                      </div>
                    );
                  })}
                </div>
            )}

            {/* If word is wrong and all boxes are filled -> Tell player to press D to delete */}
            {!levelTransition && typedLetters.length === targetWord.length &&
              letterStates.slice(0, -1).some(s => s === 'wrong') && (
              <div className="text-lg font-mono mt-1 animate-timer-pulse" style={{ color: '#ff3131' }}>
                INCORRECT INPUT — PRESS D TO DELETE AND TRY AGAIN
              </div>
            )}
          </div>          
        )}



      </div>

      {/* Keyboard */}
      <div className="flex flex-col items-center gap-4 pb-6 pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="flex gap-4">
          <div className="flex flex-col items-center gap-1">
            <KeyDisplay letter="A" active={pressedKey === 'a'} color="var(--green)" />
            <div className="text-sm font-mono opacity-40" style={{ color: 'var(--green)' }}>ADD</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <KeyDisplay letter="S" active={pressedKey === 's'} color="var(--amber)" />
            <div className="text-sm font-mono opacity-40" style={{ color: 'var(--green)' }}>SHIFT</div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <KeyDisplay letter="D" active={pressedKey === 'd'} color="#ff3131" />
            <div className="text-sm font-mono opacity-40" style={{ color: 'var(--green)' }}>DELETE</div>
          </div>
        </div>

        {/* Hint row */}
        <div className="text-sm font-mono opacity-50 text-center" style={{ color: 'var(--green)' }}>
          A = ADD an "A" | S = SHIFT the last letter | D = DELETE the last letter
        </div>
      </div>
    </div>
  );
}

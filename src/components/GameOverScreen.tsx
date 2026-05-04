import { useEffect, useState } from 'react';
import type { Difficulty, GameMode } from '../types';
import { sound } from '../sound';
import { IoSkullSharp } from "react-icons/io5";
import { getHighScore } from '../stats';

interface Props {
  score: number;
  level: number;
  reason: 'timeout';
  mode: GameMode | null;
  difficulty: Difficulty | null;
  isNewHighScore: boolean;
  onRetry: () => void;
  onMenu: () => void;
}

export default function GameOverScreen({ score, level, mode, difficulty, isNewHighScore, onRetry, onMenu }: Props) {
  const [visible, setVisible] = useState(false);
  const highScore = mode && difficulty ? getHighScore(mode, difficulty) : 0;

  useEffect(() => {
    sound.playSfx('game_over');
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className={`flex flex-col items-center gap-6 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Icon */}
        <div className="text-6xl" style={{ color: '#ff3131', filter: 'dropShadow(0 0 10px #ff3131)' }}><IoSkullSharp/></div>

        <div className="text-center">
          <div className="font-orbitron font-black text-4xl glow-red mb-2" style={{ color: '#ff3131' }}>
            GAME OVER
          </div>
          <div className="text-lg font-mono opacity-60" style={{ color: 'var(--green)' }}>
            You made it to level {level}
          </div>
          {mode && difficulty && (
            <div className="text-lg font-mono opacity-40 mt-1" style={{ color: 'var(--green)' }}>
              {mode.toUpperCase()} | {difficulty.toUpperCase()}
            </div>
          )}
        </div>

        {/* Score */}
        <div className="border px-10 py-4 text-center" style={{ borderColor: '#ff313160', background: 'var(--panel)' }}>
          <div className="text-sm font-mono opacity-50 mb-1" style={{ color: 'var(--green)' }}>FINAL SCORE</div>
          <div className="font-orbitron font-black text-4xl" style={{ color: '#ff3131' }}>
            {score.toString().padStart(6, '0')}
          </div>
          {isNewHighScore ? (
            <div className="text-lg font-orbitron font-bold mt-2 animate-timer-pulse" style={{ color: 'var(--green)', textShadow: '0 0 8px var(--green)' }}>
              ★ NEW HIGH SCORE! ★
            </div>
          ) : highScore > 0 && (
            <div className="text-md font-mono opacity-40 mt-2" style={{ color: 'var(--green)' }}>
              BEST: {highScore.toString().padStart(6, '0')}
            </div>
          )}

        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-52">
          <button
            onClick={() => { sound.playSfx('menu_select'); onRetry(); }}
            className="py-3 border-2 font-orbitron font-bold text-sm tracking-widest transition-all hover:scale-105"
            style={{ borderColor: 'var(--green)', color: 'var(--green)', background: 'transparent' }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(57,255,20,0.1)'; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            ↺ TRY AGAIN
          </button>
          <button
            onClick={() => { sound.playSfx('menu_select'); onMenu(); }}
            className="py-2 border font-orbitron text-sm font-bold tracking-wider transition-all hover:scale-105"
            style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--green)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}
          >
            ← MENU
          </button>
        </div>
      </div>
    </div>
  );
}

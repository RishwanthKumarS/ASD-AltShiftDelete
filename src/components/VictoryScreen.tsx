import { useEffect, useState } from 'react';
import type { Difficulty, GameMode } from '../types';
import { sound } from '../sound';
import { IoTrophySharp } from "react-icons/io5";

interface Props {
  score: number;
  mode: GameMode | null;
  difficulty: Difficulty | null;
  isNewHighScore: boolean;
  onPlayAgain: () => void;
  onMenu: () => void;
}

export default function VictoryScreen({ score, mode, difficulty, isNewHighScore, onPlayAgain, onMenu }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    sound.playSfx('game_win');
    setTimeout(() => setVisible(true), 100);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden" style={{ background: 'var(--bg)' }}>

      <div className={`flex flex-col items-center gap-6 transition-all duration-600 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} relative z-10`}>
        {/* Icon */}
        <div className="text-6xl animate-level-complete" style={{ color: 'var(--amber)', filter: 'drop-shadow(0 0 20px var(--amber))' }}>
          <IoTrophySharp/>
        </div>

        <div className="text-center">
          <div className="font-orbitron font-black text-5xl glow-amber mb-2" style={{ color: 'var(--amber)' }}>
            VICTORY
          </div>
          <div className="text-sm font-mono opacity-60" style={{ color: 'var(--green)' }}>
            All 10 levels cleared!
          </div>
          {mode && difficulty && (
            <div className="text-xs font-mono opacity-40 mt-1" style={{ color: 'var(--green)' }}>
              {mode.toUpperCase()} · {difficulty.toUpperCase()}
            </div>
          )}
        </div>

        {/* Score */}
        <div className="border-2 px-10 py-4 text-center" style={{ borderColor: 'var(--amber)', background: 'var(--panel)', boxShadow: '0 0 24px rgba(255,176,0,0.2)' }}>
          <div className="text-xs font-mono opacity-50 mb-1" style={{ color: 'var(--green)' }}>FINAL SCORE</div>
          <div className="font-orbitron font-black text-4xl glow-amber" style={{ color: 'var(--amber)' }}>
            {score.toString().padStart(6, '0')}
          </div>
          {isNewHighScore && (
            <div className="text-xs font-orbitron font-bold mt-2 animate-timer-pulse" style={{ color: 'var(--green)', textShadow: '0 0 8px var(--green)' }}>
              ★ NEW HIGH SCORE! ★
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-52">
          <button
            onClick={() => { sound.playSfx('menu_select'); onPlayAgain(); }}
            className="py-3 border-2 font-orbitron font-bold text-sm tracking-widest transition-all hover:scale-105"
            style={{ borderColor: 'var(--amber)', color: 'var(--amber)', background: 'transparent' }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,176,0,0.1)'; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
          >
            ▶ PLAY AGAIN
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

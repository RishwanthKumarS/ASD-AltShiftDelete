import type { Difficulty, GameMode } from '../types';
import { DIFFICULTY_CONFIGS } from '../gameLogic';
import { sound } from '../sound';

interface Props {
  mode: GameMode;
  onSelect: (d: Difficulty) => void;
  onBack: () => void;
}

const DIFFICULTIES: Difficulty[] = ['easy', 'medium', 'hard', 'insane'];

export default function DifficultySelectScreen({ mode, onSelect, onBack }: Props) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-full max-w-md px-4">
        <div className="mb-2 text-center">
          <div className="font-orbitron font-black text-2xl glow-green mb-1" style={{ color: 'var(--green)' }}>
            DIFFICULTY
          </div>
          <div className="text-md font-mono opacity-40 uppercase" style={{ color: 'var(--green)' }}>
            GameMode: {mode}
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-6 mt-6">
          {DIFFICULTIES.map(d => {
            const cfg = DIFFICULTY_CONFIGS[d];
            return (
              <button
                key={d}
                onClick={() => { sound.playSfx('menu_select'); onSelect(d); }}
                onMouseEnter={() => sound.playSfx('menu_hover')}
                className="w-full p-4 border-2 text-left transition-all duration-150 group"
                style={{ borderColor: cfg.color + '50', background: 'var(--panel)' }}
                onMouseOver={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = cfg.color;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${cfg.color}33`;
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
                }}
                onMouseOut={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = cfg.color + '50';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="min-w-20">
                    <div className="font-orbitron font-black text-lg" style={{ color: cfg.color, textShadow: `0 0 8px ${cfg.color}` }}>
                      {cfg.label}
                    </div>
                    <div className="text-xs font-bold font-mono opacity-70 mt-0.5" style={{ color: cfg.color }}>
                      {cfg.minWordLen}–{cfg.maxWordLen} letters
                    </div>
                  </div>
                  <div className="flex-1 text-sm font-mono opacity-60" style={{ color: 'var(--green)' }}>
                    {cfg.description}
                  </div>
                  <div className="text-lg opacity-30 group-hover:opacity-80 transition-opacity" style={{ color: cfg.color }}>
                    →
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button onClick={() => { sound.playSfx('menu_select'); onBack(); }}
          className="w-full py-2 border font-orbitron text-sm font-bold tracking-wider transition-all"
          style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--green)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
          ← BACK
        </button>
      </div>
    </div>
  );
}

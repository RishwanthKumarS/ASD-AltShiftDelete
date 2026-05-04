import type { GameMode } from '../types';
import { MODE_CONFIGS } from '../gameLogic';
import { sound } from '../sound';

interface Props {
  onSelect: (mode: GameMode) => void;
  onBack: () => void;
}

const MODES: GameMode[] = ['classic', 'scrambled', 'endless'];

const MODE_DETAILS: Record<GameMode, { extra: string; color: string }> = {
  classic: { extra: '10 levels • Real Words', color: '#00FF00' },
  scrambled: { extra: '10 levels • Random Letters', color: '#00FF00' },
  endless: { extra: '∞ levels • Real Words • Shrinking Timer', color: '#00FF00' },
};

export default function ModeSelectScreen({ onSelect, onBack }: Props) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-full max-w-md px-4">
        <div className="mb-8 text-center">
          <div className="font-orbitron font-black text-2xl glow-green mb-1" style={{ color: 'var(--green)' }}>
            SELECT MODE
          </div>
          <div className="text-md font-mono opacity-40" style={{ color: 'var(--green)' }}>
            CHOOSE YOUR PLAYSTYLE
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          {MODES.map(m => {
            const cfg = MODE_CONFIGS[m];
            const det = MODE_DETAILS[m];
            return (
              <button
                key={m}
                onClick={() => { sound.playSfx('menu_select'); onSelect(m); }}
                onMouseEnter={() => sound.playSfx('menu_hover')}
                className="w-full p-4 border-2 text-left transition-all duration-150 hover:scale-102 group"
                style={{ borderColor: det.color + '60', background: 'var(--panel)' }}
                onMouseOver={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = det.color;
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${det.color}33`;
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.02)';
                }}
                onMouseOut={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = det.color + '60';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }}
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl opacity-80" style={{ color: det.color }}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1">
                    <div className="font-orbitron font-bold text-base" style={{ color: det.color }}>
                      {cfg.label}
                    </div>
                    <div className="text-xs font-mono mt-1 opacity-80" style={{ color: 'var(--green)' }}>
                      {cfg.description}
                    </div>
                    <div className="text-xs font-mono mt-1 opacity-60" style={{ color: det.color }}>
                      {det.extra}
                    </div>
                  </div>
                  <div className="text-xl opacity-30 group-hover:opacity-80 transition-opacity" style={{ color: det.color }}>
                    →
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button onClick={() => { sound.playSfx('menu_select'); onBack(); }}
          className="w-full py-2 border font-orbitron text-sm font-bold tracking-wider transition-all hover:scale-105"
          style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.color = 'var(--green)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; }}>
          ← BACK
        </button>
      </div>
    </div>
  );
}

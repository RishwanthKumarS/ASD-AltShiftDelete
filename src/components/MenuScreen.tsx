import { useState, useEffect } from 'react';
import { sound } from '../sound';

interface Props {
  onPlay: () => void;
  onTutorial: () => void;
  onStats: () => void;
}

const KEY_COLORS: Record<string, string> = {
  A: 'var(--green)',
  S: 'var(--amber)',
  D: '#ff3131',
};

export default function MenuScreen({ onPlay, onTutorial, onStats }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();
      if (!['A', 'S', 'D'].includes(key)) return;
      sound.playSfx(key === 'A' ? 'key_a' : key === 'S' ? 'key_s' : 'key_d');
      setPressedKey(key);
      setTimeout(() => setPressedKey(null), 180);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleBtn = (cb: () => void) => {
    sound.playSfx('menu_select');
    cb();
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative" style={{ background: 'var(--bg)' }}>


      {/* Corner Info */}

      <div className="absolute bottom-4 left-4 text-md font-mono opacity-60" style={{ color: 'var(--green)' }}>
        2026 © RISHWANTH KUMAR S<span className="animate-blink">_</span>
      </div>
      <div className="absolute bottom-4 right-4 text-sm font-mono opacity-60" style={{ color: 'var(--green)' }}>
        VERSION 1.0.0
      </div>

      {/* Main Content */}
      <div className={`flex flex-col items-center gap-8 transition-all duration-700 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex gap-4 items-center">
            {(['A', 'S', 'D'] as const).map((letter) => {
              const active = pressedKey === letter;
              const color = KEY_COLORS[letter];
              return (
                <div
                  key={letter}
                  className={`w-20 h-20 flex items-center justify-center border-2 font-mono font-black text-4xl transition-all duration-75 ${active ? 'animate-key-press' : ''}`}
                  style={{
                    borderColor: active ? color : 'var(--green)',
                    color: active ? color : 'var(--green)',
                    background: active ? `rgba(57,255,20,0.15)` : 'var(--panel)',
                    boxShadow: active
                      ? `0 0 32px ${color}cc, inset 0 0 20px ${color}22`
                      : '0 0 20px rgba(57,255,20,0.3), inset 0 0 20px rgba(57,255,20,0.05)',
                    textShadow: active ? `0 0 12px ${color}, 0 0 30px ${color}` : '0 0 8px var(--green)',
                  }}
                >
                  {letter}
                </div>
              );
            })}
          </div>
          <div className="text-center font-vt323 text-4xl tracking-widest opacity-60 mt-1" style={{ color: 'var(--green)' }}>
            ADD + SHIFT + DELETE
          </div>
        </div>

        {/* Tagline */}
        <div className="text-center font-mono text-md tracking-wide max-w-xs" style={{ color: 'var(--text-dim)' }}>
          A FAST-PACED TYPING GAME<br />
          WITH ONLY THREE KEYS
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-56">
          <button
            onClick={() => handleBtn(onPlay)}
            onMouseEnter={() => sound.playSfx('menu_hover')}
            className="w-full py-4 font-orbitron font-bold text-lg tracking-widest border-2 transition-all duration-150 hover:scale-105 active:scale-95"
            style={{
              borderColor: 'var(--green)',
              color: 'var(--green)',
              background: 'transparent',
              boxShadow: '0 0 12px rgba(57,255,20,0.2)',
            }}
            onMouseOver={e => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(57,255,20,0.1)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 24px rgba(57,255,20,0.5)';
            }}
            onMouseOut={e => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 12px rgba(57,255,20,0.2)';
            }}
          >
            ▶ PLAY
          </button>
          <button
            onClick={() => handleBtn(onTutorial)}
            onMouseEnter={() => sound.playSfx('menu_hover')}
            className="w-full py-3 font-orbitron font-bold text-sm tracking-widest border transition-all duration-150 hover:scale-105 active:scale-95"
            style={{
              borderColor: 'var(--text-dim)',
              color: 'var(--text-dim)',
              background: 'transparent',
            }}
            onMouseOver={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)';
              (e.currentTarget as HTMLElement).style.color = 'var(--green)';
            }}
            onMouseOut={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--text-dim)';
              (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)';
            }}
          >
            ? HOW TO PLAY
          </button>

          <button
            onClick={() => handleBtn(onStats)}
            onMouseEnter={() => sound.playSfx('menu_hover')}
            className="w-full py-3 font-orbitron font-bold text-sm tracking-widest border transition-all duration-150 hover:scale-105 active:scale-95"
            style={{ borderColor: 'var(--text-dim)', color: 'var(--text-dim)', background: 'transparent' }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--green)'; (e.currentTarget as HTMLElement).style.color = 'var(--green)'; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--text-dim)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)'; }}
          >
            📈︎ STATS
          </button>

        </div>

      </div>
    </div>
  );
}
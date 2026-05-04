import { useState } from 'react';
import { sound } from '../sound';

interface Props {
  onBack: () => void;
}

const STEPS = [
  {
    title: 'THE THREE KEYS',
    content: (
      <div className="flex flex-col gap-4">
        <div className="flex gap-4 justify-center">
          {[
            { key: 'A', label: 'ADD', desc: 'Adds the letter A to your input', color: 'var(--green)' },
            { key: 'S', label: 'SHIFT', desc: 'Shifts the last letter by one place [A → B → … → Z → A]', color: 'var(--amber)' },
            { key: 'D', label: 'DELETE', desc: 'Deletes the last typed letter', color: '#ff3131' },
          ].map(({ key, label, desc, color }) => (
            <div key={key} className="flex flex-col items-center gap-2 flex-1">
              <div className="w-16 h-16 flex items-center justify-center border-2 font-orbitron font-black text-2xl"
                style={{ borderColor: color, color, background: 'var(--panel)', boxShadow: `0 0 16px ${color}44` }}>
                {key}
              </div>
              <div className="text-center">
                <div className="font-orbitron text-xs font-bold" style={{ color }}>{label}</div>
                <div className="text-xs font-mono opacity-60 mt-1" style={{ color: 'var(--green)' }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'TYPING EXAMPLE',
    content: (
      <div className="flex flex-col gap-3 font-mono text-sm">
        <div className="text-center mb-2 text-sm opacity-60" style={{ color: 'var(--green)' }}>
          How to type the word <span className="font-bold" style={{ color: 'var(--amber)' }}>"CAB"</span>
        </div>
        {[
          { keys: 'A', result: 'A', note: 'Press A → adds "A"' },
          { keys: 'S S', result: 'C', note: 'Press S twice [ A → B → C ]' },
          { keys: 'A', result: 'CA', note: 'Press A → adds "A"' },
          { keys: 'A', result: 'CAA', note: 'Press A → adds "A"' },
          { keys: 'S', result: 'CAB', note: 'Press S 2 times [ A → B ]' },
        ].map((step, i) => (
          <div key={i} className="flex items-center gap-3 px-3 py-2 border" style={{ borderColor: 'var(--border)', background: 'var(--panel)' }}>
            <div className="flex gap-1 min-w-16">
              {step.keys.split(' ').map((k, j) => (
                <span key={j} className="px-1 border text-xs font-orbitron"
                  style={{ borderColor: 'var(--border)', color: 'var(--green)' }}>{k}</span>
              ))}
            </div>
            <div className="text-lg font-bold min-w-12" style={{ color: 'var(--amber)' }}>{step.result}</div>
            <div className="text-xs opacity-60 flex-1" style={{ color: 'var(--green)' }}>{step.note}</div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'THE GOAL',
    content: (
      <div className="flex flex-col gap-4 font-mono text-sm">
        <div className="px-4 py-3 border text-center" style={{ borderColor: 'var(--green)', background: 'var(--panel)', boxShadow: '0 0 12px rgba(57,255,20,0.15)' }}>
          <div className="text-sm opacity-60 mb-1" style={{ color: 'var(--green)' }}>TARGET WORD</div>
          <div className="font-orbitron text-3xl font-black tracking-widest glow-amber" style={{ color: 'var(--amber)' }}>DARK</div>
        </div>
        <ul className="flex flex-col gap-2">
          {[
            '→ A target word is shown on screen',
            '→ Type it out using the A-S-D keys',
            '→ Match the target word before the timer runs out',
            '→ It submits automatically when correct',
            '→ Complete 10 levels to win',
          ].map((line, i) => (
            <li key={i} className="text-sm opacity-70" style={{ color: 'var(--green)' }}>{line}</li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: 'MODES & DIFFICULTY',
    content: (
      <div className="flex flex-col gap-3 font-mono text-sm">
        <div>
          <div className="text-lg font-orbitron font-bold mb-2" style={{ color: 'var(--amber)' }}>GAME MODES</div>
          {[
            { name: 'CLASSIC', desc: 'Real words' },
            { name: 'SCRAMBLED', desc: 'Words made of random letters' },
            { name: 'ENDLESS', desc: 'Infinite levels that get harder' },
          ].map(m => (
            <div key={m.name} className="flex gap-2 mb-2">
              <span className="font-bold min-w-20" style={{ color: 'var(--green)' }}>{m.name}</span>
              <span className="opacity-60" style={{ color: 'var(--green)' }}>{m.desc}</span>
            </div>
          ))}
        </div>
        <div className="border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          <div className="text-lg font-orbitron font-bold mb-2" style={{ color: 'var(--amber)' }}>DIFFICULTY</div>
          {[
            { name: 'EASY', desc: 'Short words with generous time limits', color: '#39ff14' },
            { name: 'MEDIUM', desc: 'Short and medium words with enough time', color: '#ffb000' },
            { name: 'HARD', desc: 'Medium and long words with tight time', color: '#ff7800' },
            { name: 'INSANE', desc: 'Longer words with unforgiving time limits', color: '#ff3131' },
          ].map(d => (
            <div key={d.name} className="flex gap-2 mb-1">
              <span className="font-bold min-w-20" style={{ color: d.color }}>{d.name}</span>
              <span className="opacity-60" style={{ color: 'var(--green)' }}>{d.desc}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function TutorialScreen({ onBack }: Props) {
  const [step, setStep] = useState(0);

  const next = () => {
    sound.playSfx('menu_select');
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else onBack();
  };

  const prev = () => {
    sound.playSfx('menu_select');
    setStep(s => Math.max(0, s - 1));
  };

  const current = STEPS[step];

  return (
    <div className="w-full h-full flex flex-col items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-full max-w-lg px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="font-orbitron text-md tracking-widest opacity-40" style={{ color: 'var(--green)' }}>
            HOW TO PLAY
          </div>
          <div className="flex gap-1">
            {STEPS.map((_, i) => (
              <div key={i} className="w-8 h-1 transition-all duration-300"
                style={{ background: i === step ? 'var(--green)' : 'var(--border)', boxShadow: i === step ? '0 0 8px var(--green)' : 'none' }} />
            ))}
          </div>
        </div>

        {/* Card */}
        <div className="border p-6 mb-6 animate-slide-up" key={step}
          style={{ borderColor: 'var(--border)', background: 'var(--panel)', boxShadow: '0 0 20px rgba(57,255,20,0.08)' }}>
          <div className="font-orbitron font-bold text-lg mb-5 glow-green" style={{ color: 'var(--green)' }}>
            {current.title}
          </div>
          {current.content}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 0 && (
            <button onClick={prev}
              className="py-2 px-4 border font-orbitron text-sm font-bold tracking-wider transition-all hover:scale-105"
              style={{ borderColor: 'var(--border)', color: 'var(--text-dim)' }}>
              ← BACK
            </button>
          )}
          <button onClick={next}
            className="flex-1 py-3 border-2 font-orbitron font-bold text-sm tracking-widest transition-all hover:scale-105"
            style={{ borderColor: 'var(--green)', color: 'var(--green)', background: 'transparent', boxShadow: '0 0 12px rgba(57,255,20,0.2)' }}
            onMouseOver={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(57,255,20,0.1)'; }}
            onMouseOut={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
            {step < STEPS.length - 1 ? 'NEXT →' : '✓ GOT IT'}
          </button>
        </div>

        <button onClick={() => { sound.playSfx('menu_select'); onBack(); }}
          className="w-full mt-3 text-md font-mono opacity-40 hover:opacity-60 transition-opacity"
          style={{ color: 'var(--green)' }}>
          SKIP TUTORIAL
        </button>
      </div>
    </div>
  );
}

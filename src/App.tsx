import { useState, useEffect, useCallback, useRef } from 'react';
import type { Screen, Difficulty, GameMode } from './types';
import { generateWord, calcTimeForWord, DIFFICULTY_CONFIGS } from './gameLogic';
import { sound } from './sound';
import { recordGame } from './stats';
import MenuScreen from './components/MenuScreen';
import TutorialScreen from './components/TutorialScreen';
import ModeSelectScreen from './components/ModeSelectScreen';
import DifficultySelectScreen from './components/DifficultySelectScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import VictoryScreen from './components/VictoryScreen';
import StatsScreen from './components/StatsScreen';

const TOTAL_CLASSIC_LEVELS = 10;

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [mode, setMode] = useState<GameMode | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | null>(null);
  const [level, setLevel] = useState(1);
  const [targetWord, setTargetWord] = useState('');
  const [typedLetters, setTypedLetters] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [score, setScore] = useState(0);
  const [pressedKey, setPressedKey] = useState<'a' | 's' | 'd' | null>(null);
  const [wordAnimation, setWordAnimation] = useState<'correct' | 'wrong' | 'idle'>('idle');
  const [levelTransition, setLevelTransition] = useState(false);
  const [gameOverReason, setGameOverReason] = useState<'timeout' | null>(null);
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const gameActiveRef = useRef(false);
  const levelRef = useRef(1);
  const timeLeftRef = useRef(0);
  const completingRef = useRef(false);
  const scoreRef = useRef(0);

  const stopTimer = useCallback(() => {
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  const handleLevelComplete = useCallback((currentLevel: number, currentTimeLeft: number, m: GameMode, d: Difficulty) => {
    if (!gameActiveRef.current || completingRef.current) return;
    gameActiveRef.current = false;
    completingRef.current = true;
    stopTimer();
    sound.playSfx('word_correct');
    setWordAnimation('correct');
    setLevelTransition(true);

    const nextLevel = currentLevel + 1;
    const bonus = Math.ceil(currentTimeLeft * 10 * DIFFICULTY_CONFIGS[d].scoreMultiplier);
    const newScore = scoreRef.current + bonus;
    scoreRef.current = newScore;

    setTimeout(() => {
      if (m !== 'endless' && currentLevel >= TOTAL_CLASSIC_LEVELS) {
        setScore(newScore);
        const hs = recordGame({ date: Date.now(), mode: m, difficulty: d, score: newScore, levelsCleared: currentLevel, won: true });
        setIsNewHighScore(hs);
        sound.playSfx('game_win');
        sound.playMusic('victory');
        setScreen('victory');
        completingRef.current = false;
      } else {
        setScore(newScore);
        sound.playSfx('level_up');
        setLevel(nextLevel);
        levelRef.current = nextLevel;

        const word = generateWord(m, d);
        const time = calcTimeForWord(word, d, nextLevel, m);
        setTargetWord(word);
        setTypedLetters([]);
        setTimeLeft(time);
        setTotalTime(time);
        timeLeftRef.current = time;
        setWordAnimation('idle');
        setLevelTransition(false);
        completingRef.current = false;

        setTimeout(() => {
          gameActiveRef.current = true;
          const interval = setInterval(() => {
            timeLeftRef.current = Math.max(0, parseFloat((timeLeftRef.current - 0.1).toFixed(1)));
            setTimeLeft(timeLeftRef.current);

            if (timeLeftRef.current === 5.0) {
              sound.playSfx('time_warning');
            }

            if (timeLeftRef.current <= 0) {
              clearInterval(interval);
              if (gameActiveRef.current) {
                gameActiveRef.current = false;
                sound.playSfx('time_up');
                sound.stopMusic();
                setGameOverReason('timeout');
                const finalScore = scoreRef.current;
                const hs = recordGame({ date: Date.now(), mode: m, difficulty: d, score: finalScore, levelsCleared: levelRef.current - 1, won: false });
                setIsNewHighScore(hs);
                setTimeout(() => setScreen('game_over'), 600);
              }
            }
          }, 100);
          timerRef.current = interval;
        }, 50);
      }
    }, 800);
  }, [stopTimer]);

  const startNewLevel = useCallback((lvl: number, m: GameMode, d: Difficulty) => {
    stopTimer();
    completingRef.current = false;
    const word = generateWord(m, d);
    const time = calcTimeForWord(word, d, lvl, m);
    setTargetWord(word);
    setTypedLetters([]);
    setTimeLeft(time);
    setTotalTime(time);
    timeLeftRef.current = time;
    setWordAnimation('idle');
    setLevelTransition(false);
    levelRef.current = lvl;
    gameActiveRef.current = true;

    const interval = setInterval(() => {
      timeLeftRef.current = Math.max(0, parseFloat((timeLeftRef.current - 0.1).toFixed(1)));
      setTimeLeft(timeLeftRef.current);
      if (timeLeftRef.current <= 0) {
        clearInterval(interval);
        if (gameActiveRef.current) {
          gameActiveRef.current = false;
          sound.playSfx('time_up');
          sound.stopMusic();
          setGameOverReason('timeout');
          const finalScore = scoreRef.current;
          const hs = recordGame({ date: Date.now(), mode: m, difficulty: d, score: finalScore, levelsCleared: lvl - 1, won: false });
          setIsNewHighScore(hs);
          setTimeout(() => setScreen('game_over'), 600);
        }
      }
    }, 100);
    timerRef.current = interval;
  }, [stopTimer]);

  // Keyboard Handler
  useEffect(() => {
    if (screen !== 'game') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (!['a', 's', 'd'].includes(key)) return;
      if (!gameActiveRef.current || completingRef.current) return;
      e.preventDefault();

      setPressedKey(key as 'a' | 's' | 'd');
      setTimeout(() => setPressedKey(null), 180);

      setTypedLetters(prev => {
        let next = [...prev];


        if (key === 'a') {
          if (next.length >= targetWord.length) return prev;
          sound.playSfx('key_a');
          next.push('A');
        } else if (key === 's') {
          sound.playSfx('key_s');
          
          if (next.length > 0) {
            const last = next[next.length - 1];
            const shifted = last === 'Z' ? 'A' : String.fromCharCode(last.charCodeAt(0) + 1);
            next[next.length - 1] = shifted;
          }
        } else if (key === 'd') {
          sound.playSfx('key_d');
          next = next.slice(0, -1);
        }

        if (next.length > 0 && mode && difficulty) {
          const currentTarget = targetWord;
          if (next.length === currentTarget.length && next.join('') === currentTarget) {
            setTimeout(() => handleLevelComplete(levelRef.current, timeLeftRef.current, mode, difficulty), 0);
          }
        }
        return next;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, targetWord, mode, difficulty, handleLevelComplete]);

  const startGame = useCallback((m: GameMode, d: Difficulty) => {
    setMode(m);
    setDifficulty(d);
    setLevel(1);
    levelRef.current = 1;
    setScore(0);
    scoreRef.current = 0;
    setIsNewHighScore(false);
    setGameOverReason(null);
    gameActiveRef.current = false;
    completingRef.current = false;
    setTargetWord('');
    setTypedLetters([]);
    setTimeLeft(0);
    setTotalTime(0);
    sound.playMusic('game_theme');
    setScreen('game');
    setTimeout(() => startNewLevel(1, m, d), 150);
  }, [startNewLevel]);

  const goToMenu = useCallback(() => {
    stopTimer();
    gameActiveRef.current = false;
    completingRef.current = false;
    sound.stopMusic();
    sound.playMusic('menu_theme');
    setScreen('menu');
    setMode(null);
    setDifficulty(null);
  }, [stopTimer]);

  useEffect(() => {
    const startAudio = () => {
      sound.resumeAudio();
      sound.playMusic('menu_theme');
      window.removeEventListener('keydown', startAudio);
      window.removeEventListener('click', startAudio);
    };
    window.addEventListener('keydown', startAudio);
    window.addEventListener('click', startAudio);
    return () => {
      window.removeEventListener('keydown', startAudio);
      window.removeEventListener('click', startAudio);
    };
  }, []);

  const diffColor = difficulty ? DIFFICULTY_CONFIGS[difficulty].color : '#39ff14';

  return (
    <div className="w-full h-full relative overflow-hidden">
      {screen === 'menu' && (
        <MenuScreen
          onPlay={() => setScreen('mode_select')}
          onTutorial={() => setScreen('tutorial')}
          onStats={() => setScreen('stats')}
        />
      )}
      {screen === 'tutorial' && (
        <TutorialScreen onBack={() => setScreen('menu')} />
      )}
      {screen === 'stats' && (
        <StatsScreen onBack={() => setScreen('menu')} />
      )}
      {screen === 'mode_select' && (
        <ModeSelectScreen onSelect={(m) => { setMode(m); setScreen('difficulty_select'); }} onBack={() => setScreen('menu')} />
      )}
      {screen === 'difficulty_select' && mode && (
        <DifficultySelectScreen mode={mode} onSelect={(d) => startGame(mode, d)} onBack={() => setScreen('mode_select')} />
      )}
      {screen === 'game' && mode && difficulty && (
        <GameScreen
          level={level}
          totalLevels={mode === 'endless' ? null : TOTAL_CLASSIC_LEVELS}
          targetWord={targetWord}
          typedLetters={typedLetters}
          timeLeft={timeLeft}
          totalTime={totalTime}
          score={score}
          pressedKey={pressedKey}
          wordAnimation={wordAnimation}
          levelTransition={levelTransition}
          difficulty={difficulty}
          mode={mode}
          diffColor={diffColor}
          nextLevel={level + 1}
          onMenu={goToMenu}
        />
      )}
      {screen === 'game_over' && (
        <GameOverScreen
          score={score}
          level={level}
          reason={gameOverReason || 'timeout'}
          mode={mode}
          difficulty={difficulty}
          isNewHighScore={isNewHighScore}
          onRetry={() => mode && difficulty && startGame(mode, difficulty)}
          onMenu={goToMenu}
        />
      )}
      {screen === 'victory' && (
        <VictoryScreen
          score={score}
          mode={mode}
          difficulty={difficulty}
          isNewHighScore={isNewHighScore}
          onPlayAgain={() => mode && difficulty && startGame(mode, difficulty)}
          onMenu={goToMenu}
        />
      )}
    </div>
  );
}
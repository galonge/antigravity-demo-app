import React, { useState, useEffect, useRef } from 'react';
import Timer from './components/Timer';
import Controls from './components/Controls';
import TaskList from './components/TaskList';
import Statistics from './components/Statistics';

const MODES = {
  'focus': { time: 25 * 60, label: 'Focus' },
  'short-break': { time: 5 * 60, label: 'Short Break' },
  'long-break': { time: 15 * 60, label: 'Long Break' }
};

function App() {
  const [mode, setMode] = useState('focus');
  const [timeLeft, setTimeLeft] = useState(MODES['focus'].time);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Statistics state with localStorage persistence
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('pomodoroStats');
    return saved
      ? JSON.parse(saved)
      : {
        completedSessions: { focus: 0, shortBreak: 0, longBreak: 0 },
        history: [],
      };
  });

  // Save stats to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('pomodoroStats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    // Update body class for background transition
    document.body.className = `mode-${mode}`;
  }, [mode]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Record completed session
      recordSession(mode);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, timeLeft]);

  // Record a completed session in statistics
  const recordSession = (sessionType) => {
    const sessionKey = sessionType === 'focus' ? 'focus' : sessionType === 'short-break' ? 'shortBreak' : 'longBreak';
    setStats((prev) => ({
      completedSessions: {
        ...prev.completedSessions,
        [sessionKey]: prev.completedSessions[sessionKey] + 1,
      },
      history: [
        ...prev.history,
        {
          type: sessionType,
          timestamp: new Date().toISOString(),
        },
      ],
    }));
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setTimeLeft(MODES[newMode].time);
    setIsRunning(false);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(MODES[mode].time);
  };

  return (
    <div className="glass-card">
      <Controls currentMode={mode} onModeChange={handleModeChange} />
      <Timer
        timeLeft={timeLeft}
        isRunning={isRunning}
        onStartPause={toggleTimer}
        onReset={resetTimer}
      />
      <TaskList />
      <Statistics stats={stats} />
    </div>
  );
}

export default App;

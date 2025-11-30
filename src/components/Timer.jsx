import React from 'react';

const Timer = ({ timeLeft, isRunning, onStartPause, onReset }) => {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <div style={{ 
        fontSize: '6rem', 
        fontWeight: '200', 
        color: 'var(--color-text-primary)',
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-2px'
      }}>
        {formatTime(timeLeft)}
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
        <button 
          onClick={onStartPause}
          style={{
            padding: '12px 32px',
            fontSize: '1.2rem',
            borderRadius: '50px',
            background: 'var(--color-text-primary)',
            color: 'var(--color-white)',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          {isRunning ? 'Pause' : 'Start'}
        </button>
        
        <button 
          onClick={onReset}
          style={{
            padding: '12px',
            fontSize: '1.2rem',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.5)',
            color: 'var(--color-text-primary)',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Reset Timer"
        >
          ↺
        </button>
      </div>
    </div>
  );
};

export default Timer;

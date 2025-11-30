import React from 'react';

const Controls = ({ currentMode, onModeChange }) => {
    const modes = [
        { id: 'focus', label: 'Focus' },
        { id: 'short-break', label: 'Short Break' },
        { id: 'long-break', label: 'Long Break' },
    ];

    return (
        <div style={{
            display: 'flex',
            gap: '0.5rem',
            background: 'rgba(255,255,255,0.3)',
            padding: '0.5rem',
            borderRadius: '50px',
            marginBottom: '1rem'
        }}>
            {modes.map((mode) => (
                <button
                    key={mode.id}
                    onClick={() => onModeChange(mode.id)}
                    style={{
                        padding: '8px 20px',
                        borderRadius: '24px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        background: currentMode === mode.id ? 'var(--color-white)' : 'transparent',
                        color: currentMode === mode.id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                        boxShadow: currentMode === mode.id ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
                        opacity: currentMode === mode.id ? 1 : 0.7
                    }}
                >
                    {mode.label}
                </button>
            ))}
        </div>
    );
};

export default Controls;

import React from 'react';
import PropTypes from 'prop-types';

/**
 * Statistics component displays productivity metrics including
 * completed focus sessions, breaks, and time-based summaries
 */
const Statistics = ({ stats }) => {
    // Calculate total focused time in hours
    const totalFocusedMinutes = stats.completedSessions.focus * 25;
    const totalFocusedHours = (totalFocusedMinutes / 60).toFixed(1);

    // Get today's sessions
    const today = new Date().toDateString();
    const todaySessions = stats.history.filter(
        (session) => new Date(session.timestamp).toDateString() === today
    );
    const todayFocus = todaySessions.filter((s) => s.type === 'focus').length;

    // Get this week's sessions
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekSessions = stats.history.filter(
        (session) => new Date(session.timestamp) >= weekAgo
    );
    const weekFocus = weekSessions.filter((s) => s.type === 'focus').length;

    return (
        <div style={{ width: '100%', marginTop: '1.5rem' }}>
            <h3
                style={{
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    color: 'var(--color-text-primary)',
                    marginBottom: '1rem',
                    textAlign: 'center',
                }}
            >
                Your Progress
            </h3>

            <div
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '0.75rem',
                }}
            >
                {/* Today's Sessions */}
                <div
                    style={{
                        background: 'rgba(255,255,255,0.3)',
                        borderRadius: '16px',
                        padding: '1rem',
                        textAlign: 'center',
                    }}
                >
                    <div
                        style={{
                            fontSize: '2rem',
                            fontWeight: '600',
                            color: 'var(--color-text-primary)',
                        }}
                    >
                        {todayFocus}
                    </div>
                    <div
                        style={{
                            fontSize: '0.85rem',
                            color: 'var(--color-text-secondary)',
                            marginTop: '0.25rem',
                        }}
                    >
                        Today
                    </div>
                </div>

                {/* This Week */}
                <div
                    style={{
                        background: 'rgba(255,255,255,0.3)',
                        borderRadius: '16px',
                        padding: '1rem',
                        textAlign: 'center',
                    }}
                >
                    <div
                        style={{
                            fontSize: '2rem',
                            fontWeight: '600',
                            color: 'var(--color-text-primary)',
                        }}
                    >
                        {weekFocus}
                    </div>
                    <div
                        style={{
                            fontSize: '0.85rem',
                            color: 'var(--color-text-secondary)',
                            marginTop: '0.25rem',
                        }}
                    >
                        This Week
                    </div>
                </div>

                {/* Total Sessions */}
                <div
                    style={{
                        background: 'rgba(255,255,255,0.3)',
                        borderRadius: '16px',
                        padding: '1rem',
                        textAlign: 'center',
                    }}
                >
                    <div
                        style={{
                            fontSize: '2rem',
                            fontWeight: '600',
                            color: 'var(--color-text-primary)',
                        }}
                    >
                        {stats.completedSessions.focus}
                    </div>
                    <div
                        style={{
                            fontSize: '0.85rem',
                            color: 'var(--color-text-secondary)',
                            marginTop: '0.25rem',
                        }}
                    >
                        Total Sessions
                    </div>
                </div>

                {/* Total Time */}
                <div
                    style={{
                        background: 'rgba(255,255,255,0.3)',
                        borderRadius: '16px',
                        padding: '1rem',
                        textAlign: 'center',
                    }}
                >
                    <div
                        style={{
                            fontSize: '2rem',
                            fontWeight: '600',
                            color: 'var(--color-text-primary)',
                        }}
                    >
                        {totalFocusedHours}h
                    </div>
                    <div
                        style={{
                            fontSize: '0.85rem',
                            color: 'var(--color-text-secondary)',
                            marginTop: '0.25rem',
                        }}
                    >
                        Total Time
                    </div>
                </div>
            </div>
        </div>
    );
};

Statistics.propTypes = {
    stats: PropTypes.shape({
        completedSessions: PropTypes.shape({
            focus: PropTypes.number.isRequired,
            shortBreak: PropTypes.number.isRequired,
            longBreak: PropTypes.number.isRequired,
        }).isRequired,
        history: PropTypes.arrayOf(
            PropTypes.shape({
                type: PropTypes.string.isRequired,
                timestamp: PropTypes.string.isRequired,
            })
        ).isRequired,
    }).isRequired,
};

export default Statistics;

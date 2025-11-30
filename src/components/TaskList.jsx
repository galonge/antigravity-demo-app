import React, { useState } from 'react';

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    const addTask = (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;
        setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
        setNewTask('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div style={{ width: '100%', marginTop: '1rem' }}>
            <form onSubmit={addTask} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="What are you working on?"
                    style={{
                        flex: 1,
                        padding: '12px 16px',
                        borderRadius: '12px',
                        border: 'none',
                        background: 'rgba(255,255,255,0.5)',
                        fontSize: '1rem',
                        color: 'var(--color-text-primary)',
                        outline: 'none'
                    }}
                />
                <button
                    type="submit"
                    style={{
                        background: 'var(--color-text-secondary)',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        fontSize: '1.2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    +
                </button>
            </form>

            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {tasks.map(task => (
                    <li
                        key={task.id}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '12px',
                            background: 'rgba(255,255,255,0.3)',
                            borderRadius: '12px',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <div
                            onClick={() => toggleTask(task.id)}
                            style={{
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                border: '2px solid var(--color-text-secondary)',
                                marginRight: '12px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: task.completed ? 'var(--color-text-secondary)' : 'transparent'
                            }}
                        >
                            {task.completed && <span style={{ color: 'white', fontSize: '12px' }}>✓</span>}
                        </div>
                        <span style={{
                            flex: 1,
                            textDecoration: task.completed ? 'line-through' : 'none',
                            color: task.completed ? 'var(--color-text-secondary)' : 'var(--color-text-primary)',
                            opacity: task.completed ? 0.6 : 1
                        }}>
                            {task.text}
                        </span>
                        <button
                            onClick={() => deleteTask(task.id)}
                            style={{
                                background: 'transparent',
                                color: 'var(--color-text-secondary)',
                                opacity: 0.5,
                                fontSize: '1.2rem',
                                padding: '0 8px'
                            }}
                        >
                            ×
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;

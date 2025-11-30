# Pomodoro App Architecture

## System Overview

This document provides a detailed view of the application architecture, component relationships, and data flow.

## Component Architecture

```mermaid
graph TD
    A[App.jsx] --> B[Controls.jsx]
    A --> C[Timer.jsx]
    A --> D[TaskList.jsx]
    A --> E[Statistics.jsx]
    
    A -->|manages| F[Timer State]
    A -->|manages| G[Mode State]
    A -->|manages| H[Statistics State]
    
    H -->|persists to| I[localStorage]
    I -->|loads from| H
    
    F -->|countdown| J[useEffect Hook]
    J -->|on complete| K[recordSession]
    K -->|updates| H
    
    B -->|triggers| L[handleModeChange]
    C -->|triggers| M[toggleTimer]
    C -->|triggers| N[resetTimer]
    
    style A fill:#d4e2d4
    style H fill:#f0e6d2
    style I fill:#dbe4eb
```

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant Controls
    participant App
    participant Timer
    participant Statistics
    participant localStorage

    User->>Controls: Click "Focus"
    Controls->>App: handleModeChange("focus")
    App->>App: setMode("focus")
    App->>App: setTimeLeft(1500)
    App->>Timer: Update display
    
    User->>Timer: Click "Start"
    Timer->>App: toggleTimer()
    App->>App: setIsRunning(true)
    
    loop Every second
        App->>App: setTimeLeft(prev - 1)
        App->>Timer: Update display
    end
    
    App->>App: timeLeft === 0
    App->>App: recordSession("focus")
    App->>Statistics: Update stats
    App->>localStorage: Save statistics
    Statistics->>User: Display updated metrics
```

## State Management

### App-Level State

| State Variable | Type | Purpose |
|---------------|------|---------|
| `mode` | string | Current timer mode (focus/short-break/long-break) |
| `timeLeft` | number | Remaining seconds on timer |
| `isRunning` | boolean | Whether timer is actively counting |
| `stats` | object | Statistics data structure |

### Statistics Data Structure

```javascript
{
  completedSessions: {
    focus: number,        // Count of completed focus sessions
    shortBreak: number,   // Count of completed short breaks
    longBreak: number     // Count of completed long breaks
  },
  history: [
    {
      type: string,       // Session type
      timestamp: string   // ISO 8601 timestamp
    }
  ]
}
```

## Component Responsibilities

### App.jsx
**Role**: Main application container and state manager

**Responsibilities**:
- Manage timer state (mode, time, running status)
- Track and persist statistics
- Coordinate between child components
- Handle timer countdown logic
- Record completed sessions

**Key Functions**:
- `handleModeChange(newMode)`: Switch between focus/break modes
- `toggleTimer()`: Start/pause the timer
- `resetTimer()`: Reset timer to mode's default time
- `recordSession(sessionType)`: Save completed session to statistics

### Controls.jsx
**Role**: Mode selection interface

**Responsibilities**:
- Display mode selection buttons
- Highlight current active mode
- Trigger mode changes

**Props**:
- `currentMode`: Active mode identifier
- `onModeChange`: Callback for mode changes

### Timer.jsx
**Role**: Timer display and controls

**Responsibilities**:
- Display formatted countdown time
- Provide start/pause/reset controls
- Format seconds into MM:SS display

**Props**:
- `timeLeft`: Remaining seconds
- `isRunning`: Timer state
- `onStartPause`: Start/pause callback
- `onReset`: Reset callback

### TaskList.jsx
**Role**: Task management

**Responsibilities**:
- Maintain task list state
- Add new tasks
- Toggle task completion
- Delete tasks

**State**:
- `tasks`: Array of task objects
- `newTask`: Input field value

### Statistics.jsx
**Role**: Productivity metrics display

**Responsibilities**:
- Calculate daily statistics
- Calculate weekly statistics
- Display total metrics
- Format time values

**Props**:
- `stats`: Statistics data object

**Calculations**:
- Today's sessions: Filter history by today's date
- Week's sessions: Filter history by last 7 days
- Total time: Convert session count to hours

## Styling Architecture

### CSS Variables (Design Tokens)

```css
:root {
  /* Background Colors */
  --color-bg-focus: #d4e2d4;
  --color-bg-short-break: #f0e6d2;
  --color-bg-long-break: #dbe4eb;
  
  /* Text Colors */
  --color-text-primary: #2c3e50;
  --color-text-secondary: #546e7a;
  
  /* UI Elements */
  --color-accent: #78909c;
  --color-white: #ffffff;
  --color-glass: rgba(255, 255, 255, 0.4);
  --color-glass-border: rgba(255, 255, 255, 0.6);
  
  /* Effects */
  --shadow-soft: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  
  /* Typography */
  --font-main: 'Inter', system-ui, Avenir, Helvetica, Arial, sans-serif;
}
```

### Glassmorphism Pattern

The app uses a consistent glassmorphism effect:

```css
.glass-card {
  background: var(--color-glass);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 24px;
  border: 1px solid var(--color-glass-border);
  box-shadow: var(--shadow-soft);
}
```

## Performance Considerations

### Timer Implementation
- Uses `setInterval` for countdown
- Cleans up interval on component unmount
- Only runs when `isRunning` is true

### localStorage Usage
- Saves statistics on every update (via useEffect)
- Loads statistics once on initial mount
- Uses lazy initialization for better performance

### Re-render Optimization
- Components only re-render when their props change
- State updates are batched by React
- No unnecessary re-renders in child components

## Browser Compatibility

- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **CSS Features**: Backdrop filter, CSS Grid, Flexbox
- **JavaScript**: ES6+ features (arrow functions, destructuring, etc.)
- **Storage**: localStorage API required

## Future Enhancement Opportunities

1. **Sound Notifications**: Play sound when timer completes
2. **Custom Durations**: Allow users to set custom timer lengths
3. **Dark Mode**: Add theme toggle
4. **Export Data**: Download statistics as CSV/JSON
5. **Charts**: Visual graphs of productivity over time
6. **Pomodoro Cycles**: Auto-switch between focus and breaks
7. **Browser Notifications**: Desktop notifications when timer completes
8. **Keyboard Shortcuts**: Spacebar to start/pause, R to reset
9. **Session Notes**: Add notes to completed sessions
10. **Goals**: Set daily/weekly session goals

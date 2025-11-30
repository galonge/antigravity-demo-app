# Pomodoro Productivity App

A calm and aesthetic Pomodoro timer application built with React and Vite. Track your focus sessions, manage tasks, and visualize your productivity with a beautiful, minimalist interface.

![Pomodoro App](https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop)

## ✨ Features

### 🍅 Pomodoro Timer
- **Focus Sessions**: 25-minute focused work periods
- **Short Breaks**: 5-minute breaks between sessions
- **Long Breaks**: 15-minute extended breaks
- **Timer Controls**: Start, pause, and reset functionality
- **Visual Feedback**: Smooth background color transitions between modes

### 📊 Statistics & History
- **Session Tracking**: Automatically records completed focus sessions and breaks
- **Daily Summary**: View today's completed sessions
- **Weekly Overview**: Track your productivity over the past 7 days
- **Total Metrics**: See all-time session count and total focused time
- **Persistent Data**: Statistics saved to localStorage

### ✅ Task Management
- **Task List**: Add, complete, and delete tasks
- **Visual Indicators**: Check off completed tasks
- **Clean Interface**: Minimalist task management

### 🎨 Aesthetic Design
- **Glassmorphism**: Modern glass-effect UI cards
- **Calm Color Palette**: Soft sage, muted clay, and blue-grey tones
- **Background Image**: High-quality nature-inspired imagery
- **Smooth Transitions**: Elegant animations and state changes
- **Responsive Layout**: Works on all screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.19+ or v22.12+ recommended)
- npm (v10+)

### Installation

1. **Clone the repository** (or navigate to the project directory)
   ```bash
   cd warped-equinox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📖 Usage Examples

### Starting a Focus Session

1. The app opens in **Focus** mode by default (25:00)
2. Click the **Start** button to begin your session
3. The timer will count down automatically
4. When the timer reaches 0:00, the session is recorded in your statistics
5. Switch to **Short Break** or **Long Break** mode to rest

### Managing Tasks

1. Type your task in the input field: "What are you working on?"
2. Click the **+** button to add the task
3. Click the circle icon to mark a task as complete
4. Click the **×** button to delete a task

### Viewing Statistics

Your statistics are displayed at the bottom of the app:
- **Today**: Number of focus sessions completed today
- **This Week**: Sessions completed in the last 7 days
- **Total Sessions**: All-time completed focus sessions
- **Total Time**: Total hours spent in focus mode

All statistics persist across browser sessions using localStorage.

## 🏗️ Architecture

### Project Structure

```
warped-equinox/
├── src/
│   ├── components/
│   │   ├── Timer.jsx          # Timer display and controls
│   │   ├── Controls.jsx       # Mode switching buttons
│   │   ├── TaskList.jsx       # Task management component
│   │   └── Statistics.jsx     # Statistics display
│   ├── App.jsx                # Main application logic
│   ├── index.css              # Global styles and design system
│   └── main.jsx               # React entry point
├── public/                    # Static assets
├── index.html                 # HTML template
└── package.json               # Dependencies and scripts
```

### Component Hierarchy

```
App
├── Controls (mode selection)
├── Timer (countdown display)
├── TaskList (task management)
└── Statistics (productivity metrics)
```

### State Management

The app uses React's built-in state management:

- **App.jsx** manages:
  - Current mode (focus/short-break/long-break)
  - Time remaining
  - Timer running state
  - Statistics data (with localStorage persistence)

- **TaskList.jsx** manages:
  - Task list state
  - Task completion status

### Data Persistence

Statistics are stored in `localStorage` with the following structure:

```javascript
{
  completedSessions: {
    focus: 0,
    shortBreak: 0,
    longBreak: 0
  },
  history: [
    {
      type: "focus",
      timestamp: "2025-11-30T12:00:00.000Z"
    }
  ]
}
```

### Styling Approach

The app uses **vanilla CSS** with:
- CSS custom properties (variables) for theming
- Glassmorphism effects for modern UI
- Smooth transitions for state changes
- Mobile-first responsive design

## 🎨 Design System

### Color Palette

```css
--color-bg-focus: #d4e2d4        /* Soft Sage */
--color-bg-short-break: #f0e6d2  /* Muted Clay */
--color-bg-long-break: #dbe4eb   /* Soft Blue-Grey */
--color-text-primary: #2c3e50    /* Charcoal */
--color-text-secondary: #546e7a  /* Muted Blue-Grey */
```

### Typography

- **Font Family**: Inter (with system fallbacks)
- **Timer**: 6rem, weight 200
- **Headings**: 1.1rem, weight 500
- **Body**: 1rem, weight 400

## 🛠️ Technologies

- **React 19.2.0**: UI library
- **Vite 7.2.4**: Build tool and dev server
- **PropTypes**: Runtime type checking
- **localStorage API**: Data persistence
- **CSS3**: Styling with modern features

## 📝 Code Standards

This project follows the **Airbnb React/JSX Style Guide**:
- Component props documented with PropTypes
- Inline comments for complex logic
- Functional components with hooks
- Clean, readable code structure

## 🤝 Contributing

1. Follow the existing code style
2. Add PropTypes to all components
3. Comment complex logic
4. Test all features before committing

## 📄 License

This project is open source and available for personal and educational use.

## 🙏 Acknowledgments

- Background image from [Unsplash](https://unsplash.com)
- Inspired by the Pomodoro Technique by Francesco Cirillo
- Built with modern web technologies and best practices

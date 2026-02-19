# Frontend - Customer Support Bot

Modern, responsive web interface for the Customer Support Bot built with React, Tailwind CSS, and Vite.

## 🎨 Features

- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Real-time Chat**: Smooth messaging experience with typing indicators
- **Memory Tracking**: Visual display of conversation memory and issue tracking
- **Save/Load**: Persistent conversations with easy file management
- **Advanced Options**: Track issues and mark for follow-up
- **Loading States**: Beautiful animations and loading indicators
- **Error Handling**: User-friendly error messages

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm
- Flask backend running (see parent directory)

### Installation

1. **Install dependencies:**
```bash
cd frontend
npm install
```

2. **Start the development server:**
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The optimized build will be in the `dist` folder.

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx           # Top navigation bar
│   │   ├── Sidebar.jsx          # Left sidebar with info
│   │   ├── ChatWindow.jsx       # Main chat interface
│   │   ├── MessageBubble.jsx    # Individual message display
│   │   ├── TypingIndicator.jsx  # Bot typing animation
│   │   ├── MemorySummary.jsx    # Memory stats panel
│   │   └── SaveLoadModal.jsx    # Save/Load dialogs
│   ├── utils/
│   │   └── api.js               # API client for backend
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # App entry point
│   └── index.css                # Global styles + Tailwind
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
└── postcss.config.js           # PostCSS configuration
```

## 🎯 Key Components

### ChatWindow
Main chat interface with:
- Message list with auto-scroll
- Input box with advanced options
- Issue tracking and follow-up marking
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

### MemorySummary
Right panel showing:
- Conversation statistics
- Issue counts (total, resolved, unresolved)
- List of unresolved follow-ups
- Memory insights

### SaveLoadModal
File management for:
- Saving current conversation
- Loading previous conversations
- File browser with timestamps and sizes

### Header
Top bar with:
- Connection status indicator
- Quick action buttons
- Mobile-responsive menu

### Sidebar
Left panel with:
- Memory statistics
- Bot features list
- Usage tips
- Keyboard shortcuts

## 🎨 Styling

The app uses Tailwind CSS with custom configurations:

### Custom Colors
- Primary: Blue color scheme (50-900)
- Semantic colors for status (success, warning, error)

### Custom Animations
- Fade in/out transitions
- Slide animations
- Typing indicator
- Loading shimmer effects

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔌 API Integration

The frontend communicates with the Flask backend via REST API:

### Endpoints Used
- `POST /api/chat` - Send messages
- `POST /api/memory/summary` - Get memory stats
- `POST /api/memory/clear` - Clear memory
- `POST /api/conversation/save` - Save conversation
- `POST /api/conversation/load` - Load conversation
- `GET /api/conversation/list` - List saved files
- `GET /api/health` - Health check

### Configuration
API URL can be configured via environment variable:
```bash
VITE_API_URL=http://localhost:5000
```

## 🎯 Usage

### Basic Chat
1. Type your message in the input box
2. Press Enter or click Send
3. Bot responds with context-aware answers

### Advanced Options
1. Click the alert icon next to Send
2. Add issue summary (optional)
3. Mark if requires follow-up
4. Send message

### Memory Management
1. Click Brain icon to view memory panel
2. See conversation stats and unresolved issues
3. Click Refresh to update stats

### Save/Load
1. Click Save icon to save conversation
2. Enter filename or use auto-generated
3. Click Load icon to browse saved files
4. Select file and load

### Clear Memory
1. Click Trash icon
2. Confirm deletion
3. Start fresh conversation

## 📱 Responsive Design

### Mobile (< 640px)
- Hamburger menu for sidebar
- Full-width chat
- Stacked action buttons
- Touch-optimized inputs

### Tablet (640px - 1024px)
- Collapsible sidebar
- Optimized spacing
- Touch and click support

### Desktop (> 1024px)
- Always-visible sidebar
- Multi-panel layout
- Keyboard shortcuts
- Hover effects

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      },
    },
  },
}
```

### Animations
Add custom animations in `index.css`:
```css
@keyframes your-animation {
  /* keyframes */
}
```

### Components
All components are in `src/components/` and can be easily customized.

## 🐛 Troubleshooting

### "Network Error"
- Ensure Flask backend is running on port 5000
- Check CORS is enabled
- Verify API URL in configuration

### "No saved conversations"
- Save a conversation first
- Check `saved_conversations` folder exists
- Verify write permissions

### Styling Issues
- Clear browser cache
- Rebuild with `npm run build`
- Check Tailwind configuration

## 🔧 Development

### Hot Reload
Changes to source files automatically reload the browser during development.

### Linting
```bash
npm run lint
```

### Building
```bash
npm run build
npm run preview  # Preview production build
```

## 📦 Dependencies

### Core
- React 18.2 - UI framework
- React DOM 18.2 - React renderer
- Vite 5.0 - Build tool

### Styling
- Tailwind CSS 3.4 - Utility-first CSS
- PostCSS 8.4 - CSS processing
- Autoprefixer 10.4 - CSS vendor prefixing

### Utilities
- Axios 1.6 - HTTP client
- Lucide React 0.314 - Icons
- React Markdown 9.0 - Markdown rendering

## 🚀 Performance

- Lazy loading for components
- Code splitting via Vite
- Optimized bundle size
- Efficient re-renders with React hooks
- CSS purging in production

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)
- [Axios Documentation](https://axios-http.com)

## 📄 License

Educational project for learning purposes.

---

**Happy Coding! 🎨**

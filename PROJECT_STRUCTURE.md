# 📁 Complete Project Structure

```
Customer_Bot_With_Memory/
│
├── 📄 README.md                    # Main project documentation
├── 📄 QUICKSTART.md               # 5-minute setup guide
├── 📄 FULLSTACK_SETUP.md          # Detailed setup instructions
│
├── 🔧 Backend (Python/Flask)
│   ├── api.py                     # Flask REST API server
│   ├── bot.py                     # Core bot logic with Azure OpenAI
│   ├── memory_manager.py         # Memory management system
│   ├── main.py                   # CLI interface
│   ├── examples.py               # Demo scenarios
│   ├── quick_start.py            # Quick reference guide
│   ├── requirements.txt          # Python dependencies
│   ├── .env                      # Azure OpenAI credentials
│   └── .gitignore               # Git ignore rules
│
├── 🎨 Frontend (React/Tailwind)
│   ├── public/                   # Static assets
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Header.jsx       # Top navigation bar
│   │   │   ├── Sidebar.jsx      # Info sidebar
│   │   │   ├── ChatWindow.jsx   # Main chat interface
│   │   │   ├── MessageBubble.jsx # Message display
│   │   │   ├── TypingIndicator.jsx # Bot typing animation
│   │   │   ├── MemorySummary.jsx # Memory stats panel
│   │   │   └── SaveLoadModal.jsx # File management dialogs
│   │   ├── utils/
│   │   │   └── api.js           # API client for backend
│   │   ├── App.jsx              # Main app component
│   │   ├── main.jsx             # App entry point
│   │   └── index.css            # Global styles + Tailwind
│   ├── index.html               # HTML template
│   ├── package.json             # Node dependencies
│   ├── vite.config.js          # Vite build configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── postcss.config.js       # PostCSS configuration
│   ├── README.md               # Frontend documentation
│   └── .gitignore             # Frontend ignore rules
│
├── 💾 Data Storage
│   └── saved_conversations/     # Saved chat files (auto-created)
│
└── 🚀 Startup Scripts
    ├── start.bat                 # Windows startup script
    └── start.sh                  # Linux/Mac startup script
```

## 📊 File Purposes

### Core Backend Files

**api.py** (270 lines)
- Flask REST API server
- 9 endpoints for chat, memory, and file management
- Session management
- CORS enabled for frontend

**bot.py** (120 lines)
- CustomerSupportBot class
- Azure OpenAI integration
- Memory management wrapper
- Chat interface

**memory_manager.py** (200 lines)
- MemoryManager class
- Conversation tracking
- Issue management
- Context selection with token counting
- Save/load functionality

**main.py** (130 lines)
- CLI interface
- Interactive commands
- User-friendly prompts

### Frontend Files

**App.jsx** (220 lines)
- Main React application
- State management
- API integration
- Modal handling

**ChatWindow.jsx** (150 lines)
- Chat interface with messages
- Input box with advanced options
- Auto-scrolling
- Keyboard shortcuts

**MemorySummary.jsx** (130 lines)
- Memory visualization
- Statistics display
- Unresolved issues list

**SaveLoadModal.jsx** (180 lines)
- Save/load dialog
- File browser
- File information display

**api.js** (100 lines)
- Axios-based API client
- All API methods
- Session management

### Configuration Files

**requirements.txt**
```
openai>=1.12.0
python-dotenv>=1.0.0
tiktoken>=0.5.2
flask>=3.0.0
flask-cors>=4.0.0
```

**package.json**
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "axios": "^1.6.5",
    "lucide-react": "^0.314.0",
    "react-markdown": "^9.0.1"
  },
  "devDependencies": {
    "tailwindcss": "^3.4.1",
    "vite": "^5.0.11",
    ...
  }
}
```

**.env**
```
AZURE_OPENAI_API_KEY=your_key
AZURE_OPENAI_ENDPOINT=your_endpoint
AZURE_DEPLOYMENT_NAME=gpt-4.1
```

## 🔄 Data Flow

```
User Types Message
       ↓
React ChatWindow Component
       ↓
api.js (Axios Client)
       ↓
HTTP POST to /api/chat
       ↓
Flask api.py Endpoint
       ↓
CustomerSupportBot.chat()
       ↓
MemoryManager.get_relevant_context()
       ↓
Azure OpenAI API (GPT-4)
       ↓
Response Processing
       ↓
MemoryManager.add_conversation_turn()
       ↓
JSON Response
       ↓
React State Update
       ↓
UI Renders New Message
```

## 📦 Total Project Stats

- **Total Files:** 30+
- **Total Lines of Code:** ~3,000
- **Python Files:** 7
- **JavaScript/React Files:** 12
- **Configuration Files:** 8
- **Documentation Files:** 5
- **Dependencies:**
  - Python: 5 packages
  - Node: 15+ packages

## 🎯 Key Technologies

### Backend
- **Python 3.8+** - Programming language
- **Flask** - Web framework
- **Azure OpenAI** - GPT-4 AI model
- **tiktoken** - Token counting
- **python-dotenv** - Environment variables

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

### Development
- **VS Code** - Recommended editor
- **Git** - Version control
- **npm** - Package manager
- **pip** - Python package manager

## 🎨 Design Patterns

### Backend
- **REST API** - HTTP endpoints
- **Singleton** - Bot instances per session
- **Strategy** - Selective context injection
- **Repository** - Memory persistence

### Frontend
- **Component-based** - React components
- **Hooks** - State management
- **Container/Presentational** - Component separation
- **API Client** - Centralized API calls

## 🚀 Getting Started

1. **Quick Start:**
   ```powershell
   # Backend
   pip install -r requirements.txt
   python api.py
   
   # Frontend (new terminal)
   cd frontend
   npm install
   npm run dev
   ```

2. **Or use startup script:**
   ```powershell
   # Windows
   start.bat
   
   # Linux/Mac
   chmod +x start.sh
   ./start.sh
   ```

3. **Open browser:**
   - Go to http://localhost:3000
   - Start chatting!

## 📚 Documentation Priority

1. **First Time:** Read [QUICKSTART.md](QUICKSTART.md)
2. **Detailed Setup:** Read [FULLSTACK_SETUP.md](FULLSTACK_SETUP.md)
3. **Frontend Details:** Read [frontend/README.md](frontend/README.md)
4. **Backend Details:** Read [README.md](README.md)

---

**Ready to build? Start with [QUICKSTART.md](QUICKSTART.md)! 🚀**

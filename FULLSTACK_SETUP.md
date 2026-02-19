# 🚀 Customer Support Bot - Full Stack Application

Complete web application with React frontend and Flask backend for an AI-powered customer support bot with memory.

## 📁 Project Structure

```
Customer_Bot_With_Memory/
├── backend (Python/Flask)
│   ├── api.py              # Flask REST API server
│   ├── bot.py              # Bot logic with Azure OpenAI
│   ├── memory_manager.py   # Memory management system
│   ├── main.py             # CLI interface
│   ├── examples.py         # Example scenarios
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
│
├── frontend (React/Tailwind)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── utils/         # API client
│   │   ├── App.jsx        # Main app
│   │   └── index.css      # Styles
│   ├── package.json       # Node dependencies
│   └── vite.config.js     # Build configuration
│
└── docs/
    └── SETUP_GUIDE.md     # This file
```

## 🎯 Features

### Backend (Flask + Azure OpenAI)
- ✅ RESTful API for chat interactions
- ✅ Memory persistence across sessions
- ✅ Issue tracking and resolution
- ✅ Save/Load conversations
- ✅ Context-aware responses
- ✅ Token management

### Frontend (React + Tailwind CSS)
- ✅ Modern, responsive UI
- ✅ Real-time chat interface
- ✅ Memory visualization
- ✅ File management
- ✅ Loading states & animations
- ✅ Error handling
- ✅ Mobile-friendly

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Azure OpenAI account with GPT-4 access

### Step 1: Setup Backend

```powershell
# Install Python dependencies
pip install -r requirements.txt

# Configure environment variables in .env
# (Already done with your credentials)

# Start Flask API server
python api.py
```

The backend will run on `http://localhost:5000`

### Step 2: Setup Frontend

```powershell
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install

# Start development server
npm run dev
```

The frontend will open at `http://localhost:3000`

## 📖 Detailed Setup

### Backend Setup

1. **Install Dependencies:**
```powershell
pip install openai python-dotenv tiktoken flask flask-cors
```

2. **Environment Variables:**
Already configured in `.env`:
```
AZURE_OPENAI_API_KEY=your_key
AZURE_OPENAI_ENDPOINT=your_endpoint
AZURE_DEPLOYMENT_NAME=gpt-4.1
```

3. **Run the API:**
```powershell
python api.py
```

**Available Endpoints:**
- `POST /api/chat` - Send message
- `POST /api/memory/summary` - Get memory
- `POST /api/memory/clear` - Clear memory
- `POST /api/conversation/save` - Save conversation
- `POST /api/conversation/load` - Load conversation
- `GET /api/conversation/list` - List files
- `GET /api/health` - Health check

### Frontend Setup

1. **Install Dependencies:**
```powershell
cd frontend
npm install
```

2. **Development Mode:**
```powershell
npm run dev
```

3. **Production Build:**
```powershell
npm run build
npm run preview
```

## 🎨 Usage Guide

### Basic Chat
1. Open `http://localhost:3000`
2. Type your message
3. Press Enter to send
4. Bot responds with context

### Advanced Features

**Track Issues:**
1. Click alert icon (⚠️) next to Send
2. Add issue summary
3. Mark "requires follow-up"
4. Send message

**View Memory:**
1. Click Brain icon (🧠) in header
2. See conversation stats
3. View unresolved issues
4. Refresh for updates

**Save Conversation:**
1. Click Save icon (💾)
2. Enter filename (optional)
3. Confirm save

**Load Conversation:**
1. Click Upload icon (📤)
2. Select from list
3. Load conversation

**Clear Memory:**
1. Click Trash icon (🗑️)
2. Confirm deletion
3. Start fresh

## 🔧 Configuration

### Backend Port
Edit `api.py`:
```python
app.run(debug=True, port=5000)
```

### Frontend API URL
Create `frontend/.env`:
```
VITE_API_URL=http://localhost:5000
```

### Frontend Port
Edit `frontend/vite.config.js`:
```js
server: {
  port: 3000,
}
```

## 🎯 Architecture

### Data Flow
```
User Input → React Frontend → Axios API Client
                                    ↓
                            Flask REST API
                                    ↓
                          Memory Manager
                                    ↓
                          Azure OpenAI GPT-4
                                    ↓
                          Response Processing
                                    ↓
                            Memory Update
                                    ↓
                      JSON Response to Frontend
                                    ↓
                          UI Update with Animation
```

### Memory Management
```
ConversationTurn → Memory Manager → Selective Context
       ↓                                    ↓
Issue Tracking                    Token Counting
       ↓                                    ↓
Resolution Status              Priority Selection
       ↓                                    ↓
Persistent Storage            Context Injection
```

## 🎨 Customization

### Backend

**Change System Prompt:**
Edit `bot.py`:
```python
self.system_prompt = """Your custom prompt here"""
```

**Adjust Token Limit:**
Edit `memory_manager.py`:
```python
def __init__(self, max_tokens=3000):
```

### Frontend

**Change Colors:**
Edit `frontend/tailwind.config.js`:
```js
colors: {
  primary: { /* your colors */ }
}
```

**Modify Layout:**
Edit component files in `frontend/src/components/`

## 🐛 Troubleshooting

### Backend Issues

**"ModuleNotFoundError"**
```powershell
pip install -r requirements.txt
```

**"Error communicating with Azure OpenAI"**
- Check `.env` credentials
- Verify API key is active
- Ensure deployment name is correct

**"Port already in use"**
```powershell
# Change port in api.py or kill process
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Frontend Issues

**"Network Error"**
- Ensure backend is running
- Check API URL configuration
- Verify CORS is enabled

**"npm install fails"**
```powershell
# Clear cache and retry
npm cache clean --force
npm install
```

**"Page not loading"**
- Check browser console for errors
- Clear browser cache
- Try incognito mode

## 📊 Testing

### Backend Testing
```powershell
# Test health endpoint
curl http://localhost:5000/api/health

# Test chat endpoint
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"session_id\":\"test\",\"message\":\"Hello\"}"
```

### Frontend Testing
1. Open browser developer tools
2. Check Network tab for API calls
3. Check Console for errors

## 🚀 Deployment

### Backend Deployment
- Deploy to Azure App Service
- Use Gunicorn for production
- Set environment variables
- Enable HTTPS

### Frontend Deployment
- Build: `npm run build`
- Deploy `dist` folder to:
  - Netlify
  - Vercel
  - Azure Static Web Apps
  - GitHub Pages

## 📚 API Documentation

### POST /api/chat
Send a message to the bot.

**Request:**
```json
{
  "session_id": "string",
  "message": "string",
  "issue_summary": "string (optional)",
  "requires_followup": boolean
}
```

**Response:**
```json
{
  "response": "string",
  "memory": {
    "total_conversations": number,
    "total_issues": number,
    "resolved_issues": number,
    "unresolved_followups": number,
    "unresolved_list": ["string"]
  },
  "timestamp": "string"
}
```

### POST /api/memory/summary
Get memory summary.

**Request:**
```json
{
  "session_id": "string"
}
```

**Response:**
```json
{
  "summary": { /* memory object */ },
  "timestamp": "string"
}
```

## 🎓 Learning Path

1. **Understand Backend:**
   - Read `memory_manager.py`
   - Study `bot.py`
   - Explore `api.py`

2. **Understand Frontend:**
   - Study `App.jsx`
   - Explore components
   - Review `api.js`

3. **Test Integration:**
   - Run both servers
   - Test features
   - Monitor network calls

4. **Customize:**
   - Modify system prompt
   - Change UI design
   - Add new features

## 📝 Tips

- **Development:** Use Chrome DevTools for debugging
- **API Testing:** Use Postman or curl for API testing
- **Code Quality:** Follow ESLint rules
- **Git:** Commit frequently with clear messages
- **Documentation:** Update docs when changing features

## 🎯 Next Steps

1. **Add Features:**
   - User authentication
   - Multiple bots
   - Voice input
   - File uploads

2. **Improve UX:**
   - Dark mode
   - Themes
   - Accessibility
   - Internationalization

3. **Optimize:**
   - Caching
   - Lazy loading
   - Code splitting
   - Performance monitoring

## 🤝 Contributing

This is an educational project. Feel free to:
- Fork the repository
- Make improvements
- Share your learnings
- Help others

## 📄 License

Educational project for learning purposes.

---

**Ready to start? Run the commands above and start chatting! 🚀**

# 🚀 Quick Start Guide - Customer Support Bot

## Get Running in 5 Minutes!

### Step 1: Install Backend Dependencies (2 min)
```powershell
pip install -r requirements.txt
```

### Step 2: Start Backend Server (1 min)
```powershell
python api.py
```
Leave this terminal running. Backend will be at `http://localhost:5000`

### Step 3: Start Frontend (2 min)
Open a **NEW terminal window**:
```powershell
cd frontend
npm install
npm run dev
```

### Step 4: Open Browser
Go to `http://localhost:3000` and start chatting! 🎉

---

## 📱 How to Use

### Basic Chat
1. Type your message
2. Press Enter
3. Bot responds instantly

### Advanced Options
- Click **⚠️** icon to track issues
- Click **🧠** to view memory
- Click **💾** to save conversation
- Click **📤** to load saved chats
- Click **🗑️** to clear memory

### Example Conversation
```
You: I can't log into my account
Bot: [Provides help and remembers the issue]

You: Also, my order hasn't arrived
Bot: [Helps with order, remembers login issue]

You: Login is fixed now, thanks!
Bot: [Marks login as resolved, still tracks order]
```

---

## 🐛 Troubleshooting

**Backend won't start?**
```powershell
pip install flask flask-cors
```

**Frontend shows network error?**
- Make sure backend is running
- Check `http://localhost:5000/api/health`

**npm install fails?**
```powershell
npm cache clean --force
npm install
```

---

## 📚 What's Next?

1. **Read Full Documentation:**
   - [FULLSTACK_SETUP.md](FULLSTACK_SETUP.md) - Complete setup guide
   - [frontend/README.md](frontend/README.md) - Frontend details
   - [README.md](README.md) - Project overview

2. **Explore the Code:**
   - `api.py` - Backend API endpoints
   - `frontend/src/App.jsx` - React app
   - `memory_manager.py` - Memory system

3. **Try Features:**
   - Save and load conversations
   - Track multiple issues
   - View memory statistics
   - Clear and restart

---

## 🎯 Key Features

✅ **Remembers Everything** - Previous issues, responses, follow-ups
✅ **Smart Context** - Selective memory injection
✅ **Save/Load** - Persistent conversations
✅ **Beautiful UI** - Modern, responsive design
✅ **Real-time** - Instant responses with loading states

---

**Need Help?** Check the Troubleshooting section in [FULLSTACK_SETUP.md](FULLSTACK_SETUP.md)

**Happy Chatting! 🎉**

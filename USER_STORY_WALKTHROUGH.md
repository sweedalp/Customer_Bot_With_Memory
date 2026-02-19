# 📖 User Story Walkthrough: Sending a Message with Issue Tracking

## 🎭 User Story

**As a** customer with a login problem  
**I want to** send a message to the support bot and have it tracked as an issue  
**So that** the bot remembers my problem in future conversations

### Acceptance Criteria
✅ User can type and send a message  
✅ Message is marked as requiring follow-up  
✅ Bot responds with helpful information  
✅ Issue is tracked in memory  
✅ Memory summary updates with unresolved count  
✅ UI updates smoothly with animations  

---

## 🔄 Complete Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER ACTION                             │
│  Types: "I can't log into my account"                          │
│  Marks: ✓ Requires follow-up                                   │
│  Issue: "Login failure"                                        │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 1: FRONTEND - ChatWindow.jsx (User Input)                │
│  Line 47-54: handleSubmit() function                           │
│  • Prevents default form submission                            │
│  • Validates input not empty                                   │
│  • Calls onSendMessage callback                                │
│  • Resets form state                                           │
└────────────────────────┬────────────────────────────────────────┘
                         │ Function Call
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 2: FRONTEND - App.jsx (State Management)                 │
│  Line 62-92: handleSendMessage() function                      │
│  • Optimistic update (add user message to UI)                  │
│  • Set loading state (show typing indicator)                   │
│  • Prepare data for API call                                   │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP POST Request
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 3: FRONTEND - api.js (API Client)                        │
│  Line 31-40: chatAPI.sendMessage() function                    │
│  • Creates axios POST request                                   │
│  • Attaches session_id from localStorage                        │
│  • Sends message + metadata                                     │
└────────────────────────┬────────────────────────────────────────┘
                         │ Network (HTTP)
                         ├─ POST http://localhost:5000/api/chat
                         │  Body: {
                         │    "session_id": "session_1708345200_abc123",
                         │    "message": "I can't log into my account",
                         │    "issue_summary": "Login failure",
                         │    "requires_followup": true
                         │  }
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 4: BACKEND - api.py (Flask Endpoint)                     │
│  Line 35-77: /api/chat route handler                           │
│  • Receives and validates request                              │
│  • Extracts parameters from JSON body                          │
│  • Gets or creates bot instance for session                    │
└────────────────────────┬────────────────────────────────────────┘
                         │ Function Call
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 5: BACKEND - bot.py (Bot Logic)                          │
│  Line 60-104: CustomerSupportBot.chat() method                 │
│  • Requests relevant context from memory                        │
│  • Builds message structure for GPT-4                          │
│  • Calls Azure OpenAI API                                      │
└────────────────────────┬────────────────────────────────────────┘
                         │ Function Call
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 6: BACKEND - memory_manager.py (Context Retrieval)       │
│  Line 64-115: MemoryManager.get_relevant_context()             │
│  • Retrieves unresolved follow-ups (Priority 1)                │
│  • Gets recent issues (Priority 2)                             │
│  • Fetches conversation history (Priority 3)                   │
│  • Counts tokens and ensures within limit                      │
│  • Returns formatted context string                            │
└────────────────────────┬────────────────────────────────────────┘
                         │ Return Value
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 7: BACKEND - bot.py (Azure OpenAI Call)                  │
│  Line 79-85: client.chat.completions.create()                  │
│  • Sends [system_prompt, context, user_message] to GPT-4       │
│  • Temperature: 0.7 (balanced creativity)                       │
│  • Max tokens: 500 (response limit)                            │
└────────────────────────┬────────────────────────────────────────┘
                         │ Network (HTTPS)
                         ├─ POST https://ruthv-mk14bf4j-eastus2.openai.azure.com/
                         │  Messages: [
                         │    {role: "system", content: "You are helpful..."},
                         │    {role: "user", content: "I can't log into..."}
                         │  ]
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  AZURE OPENAI (GPT-4 Processing)                               │
│  • Analyzes user message                                        │
│  • Generates contextual response                                │
│  • Returns completion                                           │
│  Response: "I'm sorry to hear you're having trouble..."        │
└────────────────────────┬────────────────────────────────────────┘
                         │ Return Value
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 8: BACKEND - bot.py (Response Processing)                │
│  Line 87-90: Extract response and detect resolution            │
│  • Gets bot response from API result                            │
│  • Checks for resolution keywords                              │
│  • resolved = False (no resolution keywords found)              │
└────────────────────────┬────────────────────────────────────────┘
                         │ Function Call
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 9: BACKEND - memory_manager.py (Store in Memory)         │
│  Line 46-61: MemoryManager.add_conversation_turn()             │
│  • Creates ConversationTurn object with metadata                │
│  • Adds to conversation_history                                 │
│  • Adds to customer_issues list                                 │
│  • Adds to unresolved_followups list                            │
└────────────────────────┬────────────────────────────────────────┘
                         │ Return Value
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 10: BACKEND - api.py (Build JSON Response)               │
│  Line 68-73: Construct response with memory                    │
│  • Bot response text                                            │
│  • Memory summary (total_conversations, unresolved, etc.)       │
│  • Timestamp                                                    │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTP Response (JSON)
                         ├─ Status: 200 OK
                         │  Body: {
                         │    "response": "I'm sorry to hear...",
                         │    "memory": {
                         │      "total_conversations": 1,
                         │      "total_issues": 1,
                         │      "resolved_issues": 0,
                         │      "unresolved_followups": 1,
                         │      "unresolved_list": ["Login failure"]
                         │    },
                         │    "timestamp": "2026-02-19T10:30:00.123456"
                         │  }
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 11: FRONTEND - App.jsx (Update State)                    │
│  Line 75-78: Process API response                              │
│  • Add bot message to messages array                            │
│  • Update memory state                                          │
│  • Set loading to false                                         │
└────────────────────────┬────────────────────────────────────────┘
                         │ React Re-render
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 12: FRONTEND - UI Update                                 │
│  • MessageBubble renders with animation                         │
│  • Auto-scroll to latest message                                │
│  • Memory panel updates (if visible)                            │
│  • Typing indicator removed                                     │
└─────────────────────────────────────────────────────────────────┘
```

---

## 💻 Code Walkthrough with Line Numbers

### STEP 1: Frontend - User Types and Submits (ChatWindow.jsx)

**File:** `frontend/src/components/ChatWindow.jsx`

```javascript
// Lines 5-11: Import statements
import { useRef, useEffect, useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

// Lines 13-21: Component state initialization
function ChatWindow({ messages, isLoading, onSendMessage }) {
  const [inputValue, setInputValue] = useState('');
  const [issueSummary, setIssueSummary] = useState('');
  const [requiresFollowup, setRequiresFollowup] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

// Lines 23-30: Auto-scroll effect
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

// Lines 32-46: Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();  // Prevent page reload
    
    // Validation: Don't submit if empty or loading
    if (!inputValue.trim() || isLoading) return;

    // Call parent component's handler with all data
    onSendMessage(inputValue, issueSummary || null, requiresFollowup);
    
    // Reset form state
    setInputValue('');
    setIssueSummary('');
    setRequiresFollowup(false);
    setShowAdvanced(false);
    inputRef.current?.focus();
  };

// Lines 48-54: Keyboard shortcut handler
  const handleKeyPress = (e) => {
    // Enter = submit, Shift+Enter = new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

// Lines 125-180: Render form UI
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Messages display area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input form */}
      <div className="border-t border-gray-200 bg-white p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          
          {/* Advanced options (issue summary, follow-up checkbox) */}
          {showAdvanced && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg space-y-2">
              <input
                type="text"
                value={issueSummary}
                onChange={(e) => setIssueSummary(e.target.value)}
                placeholder="Brief description of the issue..."
              />
              <label>
                <input
                  type="checkbox"
                  checked={requiresFollowup}
                  onChange={(e) => setRequiresFollowup(e.target.checked)}
                />
                This issue requires follow-up
              </label>
            </div>
          )}

          {/* Input and send button */}
          <div className="flex items-end space-x-2">
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message here..."
            />
            <button type="submit" disabled={!inputValue.trim() || isLoading}>
              <Send /> Send
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
```

**What happens here:**
1. User types: "I can't log into my account"
2. User clicks advanced options (⚠️ icon)
3. User enters issue summary: "Login failure"
4. User checks "requires follow-up" ✓
5. User clicks Send or presses Enter
6. `handleSubmit()` is called
7. Calls `onSendMessage()` with three parameters

**Data at this stage:**
```javascript
inputValue = "I can't log into my account"
issueSummary = "Login failure"
requiresFollowup = true
```

---

### STEP 2: Frontend - App Component Handles Message (App.jsx)

**File:** `frontend/src/App.jsx`

```javascript
// Lines 1-6: Import statements
import { useState, useEffect, useRef } from 'react';
import { Bot, MessageSquare, Brain, Save, Upload, Trash2, Menu, X, Info } from 'lucide-react';
import ChatWindow from './components/ChatWindow';
import { chatAPI } from './utils/api';

// Lines 10-18: App component state
function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [memory, setMemory] = useState(null);
  const [error, setError] = useState(null);

// Lines 36-45: Helper functions to add messages
  const addBotMessage = (content) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'bot',
      content,
      timestamp: new Date().toISOString(),
    }]);
  };

  const addUserMessage = (content) => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      type: 'user',
      content,
      timestamp: new Date().toISOString(),
    }]);
  };

// Lines 47-81: Main message handler
  const handleSendMessage = async (message, issueSummary, requiresFollowup) => {
    // Validation
    if (!message.trim() || isLoading) return;

    // OPTIMISTIC UPDATE: Show user message immediately
    addUserMessage(message);
    
    // Show loading state (typing indicator)
    setIsLoading(true);
    setError(null);

    try {
      // API CALL: Send to backend
      const response = await chatAPI.sendMessage(
        message,           // "I can't log into my account"
        issueSummary,      // "Login failure"
        requiresFollowup   // true
      );
      
      // SUCCESS: Add bot response
      addBotMessage(response.response);
      
      // UPDATE MEMORY: Store memory summary
      setMemory(response.memory);
      
    } catch (error) {
      // ERROR HANDLING
      console.error('Error sending message:', error);
      setError(error.response?.data?.error || 'Failed to send message');
      addBotMessage("I apologize, but I encountered an error. Please try again.");
    } finally {
      // CLEANUP: Remove loading state
      setIsLoading(false);
    }
  };

// Lines 195-200: Render with ChatWindow
  return (
    <div className="h-screen flex flex-col">
      <Header {...headerProps} />
      <div className="flex-1 flex">
        <ChatWindow
          messages={messages}
          isLoading={isLoading}
          onSendMessage={handleSendMessage}  // Pass handler down
        />
      </div>
    </div>
  );
}
```

**What happens here:**
1. Receives callback from ChatWindow with three parameters
2. Immediately adds user message to UI (optimistic update)
3. Sets loading state to show typing indicator
4. Calls API client to send message to backend
5. Waits for response (async)
6. Updates UI with bot response and memory

**Messages state progression:**
```javascript
// Before send
messages = []

// After addUserMessage (immediate)
messages = [
  {
    id: 1708345200123,
    type: 'user',
    content: "I can't log into my account",
    timestamp: "2026-02-19T10:30:00.123Z"
  }
]

// After API response
messages = [
  { /* user message */ },
  {
    id: 1708345203456,
    type: 'bot',
    content: "I'm sorry to hear you're having trouble accessing...",
    timestamp: "2026-02-19T10:30:03.456Z"
  }
]
```

---

### STEP 3: Frontend - API Client Makes HTTP Request (api.js)

**File:** `frontend/src/utils/api.js`

```javascript
// Lines 1-7: Imports and setup
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Lines 9-18: Session ID management
export const getSessionId = () => {
  let sessionId = localStorage.getItem('bot_session_id');
  if (!sessionId) {
    // Generate unique ID: session_timestamp_random
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('bot_session_id', sessionId);
  }
  return sessionId;
};

// Lines 20-47: API methods
export const chatAPI = {
  // Send message to bot
  sendMessage: async (message, issueSummary = null, requiresFollowup = false) => {
    // Make POST request to /api/chat endpoint
    const response = await api.post('/api/chat', {
      session_id: getSessionId(),        // "session_1708345200_abc123"
      message: message,                  // "I can't log into my account"
      issue_summary: issueSummary,       // "Login failure"
      requires_followup: requiresFollowup // true
    });
    return response.data;  // Return JSON response
  },

  // Other methods...
  getMemorySummary: async () => { /* ... */ },
  clearMemory: async () => { /* ... */ },
  saveConversation: async (filename) => { /* ... */ },
  loadConversation: async (filename) => { /* ... */ },
};
```

**What happens here:**
1. Gets session ID from localStorage (or creates new one)
2. Creates axios POST request to `http://localhost:5000/api/chat`
3. Sends JSON body with all parameters
4. Waits for HTTP response
5. Returns parsed JSON data

**HTTP Request:**
```http
POST http://localhost:5000/api/chat HTTP/1.1
Content-Type: application/json

{
  "session_id": "session_1708345200_abc123",
  "message": "I can't log into my account",
  "issue_summary": "Login failure",
  "requires_followup": true
}
```

---

### STEP 4: Backend - Flask API Receives Request (api.py)

**File:** `api.py`

```python
# Lines 1-8: Imports
from flask import Flask, request, jsonify
from flask_cors import CORS
from bot import CustomerSupportBot
import os
from datetime import datetime

# Lines 10-12: Initialize Flask app
app = Flask(__name__)
CORS(app)  # Enable cross-origin requests from React

# Lines 14-15: Session storage (in-memory dictionary)
bot_sessions = {}

# Lines 18-24: Helper function to manage bot instances
def get_or_create_bot(session_id):
    """Get existing bot or create new one for session"""
    if session_id not in bot_sessions:
        # Create new bot with its own memory
        bot_sessions[session_id] = CustomerSupportBot()
    return bot_sessions[session_id]

# Lines 35-77: Main chat endpoint
@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Send a message to the bot and get a response
    
    Request body:
    {
        "session_id": "unique-session-id",
        "message": "user message",
        "issue_summary": "optional issue summary",
        "requires_followup": false
    }
    """
    try:
        # STEP 1: Parse request JSON
        data = request.json
        session_id = data.get('session_id', 'default')
        message = data.get('message', '')
        issue_summary = data.get('issue_summary')
        requires_followup = data.get('requires_followup', False)
        
        # STEP 2: Validate input
        if not message:
            return jsonify({'error': 'Message is required'}), 400
        
        # STEP 3: Get bot instance for this session
        # If session exists, reuse bot (preserves memory)
        # If new session, create new bot
        bot = get_or_create_bot(session_id)
        
        # STEP 4: Call bot's chat method
        response = bot.chat(
            message,
            issue_summary=issue_summary,
            requires_followup=requires_followup
        )
        
        # STEP 5: Get updated memory summary
        memory = bot.get_memory_summary()
        
        # STEP 6: Return JSON response
        return jsonify({
            'response': response,           # Bot's text response
            'memory': memory,               # Memory statistics
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        # ERROR HANDLING: Return error to frontend
        return jsonify({'error': str(e)}), 500
```

**What happens here:**
1. Flask receives POST request at `/api/chat`
2. Extracts JSON data from request body
3. Gets session_id: "session_1708345200_abc123"
4. Looks up or creates bot for this session
5. Calls bot.chat() with message and metadata
6. Gets memory summary
7. Returns JSON response

**Data at this stage:**
```python
session_id = "session_1708345200_abc123"
message = "I can't log into my account"
issue_summary = "Login failure"
requires_followup = True

# Bot instance retrieved or created
bot = CustomerSupportBot()  # Has its own memory
```

---

### STEP 5: Backend - Bot Processes Message (bot.py)

**File:** `bot.py`

```python
# Lines 1-7: Imports
import os
from openai import AzureOpenAI
from dotenv import load_dotenv
from memory_manager import MemoryManager
from typing import Optional

# Lines 9-12: Bot class definition
class CustomerSupportBot:
    """
    Customer support bot with persistent memory
    """
    
    def __init__(self):
        """Initialize bot with Azure OpenAI and memory"""
        # STEP 1: Load environment variables
        load_dotenv()
        
        # STEP 2: Initialize Azure OpenAI client
        self.client = AzureOpenAI(
            api_key=os.getenv("AZURE_OPENAI_API_KEY"),
            api_version="2024-02-15-preview",
            azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT")
        )
        
        self.deployment_name = os.getenv("AZURE_DEPLOYMENT_NAME")
        
        # STEP 3: Initialize memory manager
        self.memory = MemoryManager(max_tokens=3000, model="gpt-4")
        
        # STEP 4: Set system prompt (bot personality)
        self.system_prompt = """You are a helpful customer support agent. 
Your role is to assist customers with their issues, remember previous conversations, 
and track unresolved follow-ups.

When responding:
1. Be empathetic and professional
2. Reference previous issues when relevant
3. Clearly indicate if an issue requires follow-up
4. Summarize the issue briefly when first mentioned
5. Confirm when issues are resolved

Always maintain context from previous interactions."""
    
    # Lines 60-104: Main chat method
    def chat(
        self,
        user_message: str,
        issue_summary: Optional[str] = None,
        requires_followup: bool = False
    ) -> str:
        """
        Send a message and get response
        
        Args:
            user_message: "I can't log into my account"
            issue_summary: "Login failure"
            requires_followup: True
            
        Returns:
            Bot's response text
        """
        # STEP 1: Get relevant context from memory
        # This is THE KEY FEATURE - selective context!
        context = self.memory.get_relevant_context(user_message)
        
        # STEP 2: Build message array for GPT-4
        messages = [
            # System message (bot instructions)
            {"role": "system", "content": self.system_prompt}
        ]
        
        # STEP 3: Add context if available
        if context:
            messages.append({
                "role": "system",
                "content": f"CONVERSATION CONTEXT:\n{context}"
            })
        
        # STEP 4: Add current user message
        messages.append({"role": "user", "content": user_message})
        
        # STEP 5: Call Azure OpenAI
        try:
            response = self.client.chat.completions.create(
                model=self.deployment_name,  # "gpt-4.1"
                messages=messages,
                temperature=0.7,   # Creativity (0=deterministic, 1=creative)
                max_tokens=500    # Response length limit
            )
            
            # STEP 6: Extract response text
            bot_response = response.choices[0].message.content
            
            # STEP 7: Detect if issue is resolved (keyword matching)
            resolved = any(word in bot_response.lower() for word in [
                'resolved', 'fixed', 'solved', 'completed', 'success'
            ])
            
            # STEP 8: Store conversation in memory
            self.memory.add_conversation_turn(
                customer_message=user_message,
                bot_response=bot_response,
                issue_summary=issue_summary,
                resolved=resolved,
                requires_followup=requires_followup and not resolved
            )
            
            return bot_response
            
        except Exception as e:
            error_msg = f"Error communicating with Azure OpenAI: {str(e)}"
            print(error_msg)
            return error_msg
    
    # Lines 106-110: Get memory summary
    def get_memory_summary(self):
        """Get current memory statistics"""
        return self.memory.get_summary()
```

**What happens here:**
1. Gets relevant context from memory manager
2. Builds messages array: [system_prompt, context, user_message]
3. Calls Azure OpenAI API with messages
4. Waits for GPT-4 to generate response
5. Extracts response text
6. Detects if issue is resolved (keyword search)
7. Stores conversation turn in memory
8. Returns response text

**Data at this stage:**
```python
user_message = "I can't log into my account"
issue_summary = "Login failure"
requires_followup = True

# Context retrieved from memory (empty on first message)
context = ""

# Messages sent to GPT-4
messages = [
    {
        "role": "system",
        "content": "You are a helpful customer support agent..."
    },
    {
        "role": "user",
        "content": "I can't log into my account"
    }
]

# After Azure OpenAI call
bot_response = "I'm sorry to hear you're having trouble accessing your account. Let me help you with that. First, let's try these steps:\n\n1. Clear your browser cache and cookies\n2. Try using incognito/private mode\n3. Check if your email is verified\n\nCan you tell me what error message you're seeing?"

resolved = False  # No resolution keywords found
```

---

### STEP 6: Backend - Memory Manager Handles Context (memory_manager.py)

**File:** `memory_manager.py`

```python
# Lines 1-8: Imports
import json
import datetime
from typing import List, Dict, Optional
from dataclasses import dataclass, asdict
import tiktoken

# Lines 10-19: ConversationTurn data structure
@dataclass
class ConversationTurn:
    """Represents a single turn in the conversation"""
    timestamp: str
    customer_message: str
    bot_response: str
    issue_summary: Optional[str] = None
    resolved: bool = False
    requires_followup: bool = False
    
    def to_dict(self) -> Dict:
        return asdict(self)

# Lines 21-40: MemoryManager class initialization
class MemoryManager:
    """
    Manages conversation memory with selective context injection
    """
    
    def __init__(self, max_tokens: int = 3000, model: str = "gpt-4"):
        """
        Initialize memory manager
        
        Args:
            max_tokens: Maximum tokens for context (3000)
            model: Model name for token counting ("gpt-4")
        """
        self.max_tokens = max_tokens
        self.conversation_history: List[ConversationTurn] = []
        self.customer_issues: List[Dict] = []
        self.unresolved_followups: List[Dict] = []
        
        # Initialize tokenizer for accurate token counting
        try:
            self.encoding = tiktoken.encoding_for_model(model)
        except KeyError:
            self.encoding = tiktoken.get_encoding("cl100k_base")
    
    # Lines 42-73: Add conversation turn to memory
    def add_conversation_turn(
        self,
        customer_message: str,
        bot_response: str,
        issue_summary: Optional[str] = None,
        resolved: bool = False,
        requires_followup: bool = False
    ):
        """Add a new conversation turn to memory"""
        # STEP 1: Create ConversationTurn object
        turn = ConversationTurn(
            timestamp=datetime.datetime.now().isoformat(),
            customer_message=customer_message,
            bot_response=bot_response,
            issue_summary=issue_summary,
            resolved=resolved,
            requires_followup=requires_followup
        )
        
        # STEP 2: Add to conversation history
        self.conversation_history.append(turn)
        
        # STEP 3: Track issue if summary provided
        if issue_summary:
            self.customer_issues.append({
                "timestamp": turn.timestamp,
                "issue": issue_summary,      # "Login failure"
                "resolved": resolved,        # False
                "context": customer_message  # Full message
            })
        
        # STEP 4: Track unresolved follow-ups
        if requires_followup and not resolved:
            self.unresolved_followups.append({
                "timestamp": turn.timestamp,
                "issue": issue_summary or customer_message[:100],
                "last_response": bot_response
            })
    
    # Lines 75-120: Get relevant context (THE KEY METHOD!)
    def get_relevant_context(self, current_message: str) -> str:
        """
        Retrieve relevant context for current message
        Uses selective injection based on token limits
        
        This is the CORE INNOVATION of the project!
        """
        context_parts = []
        
        # PRIORITY 1: Unresolved follow-ups (HIGHEST)
        if self.unresolved_followups:
            followup_text = "⚠️ UNRESOLVED FOLLOW-UPS:\n"
            for followup in self.unresolved_followups[-3:]:  # Last 3
                followup_text += f"- {followup['issue']} (from {followup['timestamp']})\n"
            context_parts.append(followup_text)
        
        # PRIORITY 2: Recent customer issues (IMPORTANT)
        if self.customer_issues:
            issues_text = "\n📋 PREVIOUS ISSUES:\n"
            for issue in self.customer_issues[-5:]:  # Last 5
                status = "✅ RESOLVED" if issue['resolved'] else "❌ UNRESOLVED"
                issues_text += f"- {issue['issue']} [{status}]\n"
            context_parts.append(issues_text)
        
        # PRIORITY 3: Recent conversation history (NICE-TO-HAVE)
        if self.conversation_history:
            history_text = "\n💬 RECENT CONVERSATION:\n"
            recent_turns = self.conversation_history[-3:]  # Last 3 turns
            
            for turn in recent_turns:
                history_text += f"\nCustomer: {turn.customer_message}\n"
                history_text += f"Bot: {turn.bot_response}\n"
            
            context_parts.append(history_text)
        
        # STEP: Combine all context
        full_context = "\n".join(context_parts)
        
        # STEP: Count tokens using tiktoken
        token_count = len(self.encoding.encode(full_context))
        
        # STEP: Check if exceeds limit
        if token_count > self.max_tokens:
            # Drop low-priority context (recent conversation)
            priority_context = []
            if self.unresolved_followups:
                priority_context.append(context_parts[0])  # Keep unresolved
            if self.customer_issues:
                priority_context.append(context_parts[1])  # Keep issues
            full_context = "\n".join(priority_context)
        
        return full_context
    
    # Lines 140-151: Get memory summary
    def get_summary(self) -> Dict:
        """Get summary of current memory state"""
        return {
            "total_conversations": len(self.conversation_history),
            "total_issues": len(self.customer_issues),
            "resolved_issues": sum(1 for issue in self.customer_issues if issue['resolved']),
            "unresolved_followups": len(self.unresolved_followups),
            "unresolved_list": [f['issue'] for f in self.unresolved_followups]
        }
```

**What happens here:**

**When getting context (Step 6 in bot.py):**
1. On first message, all lists are empty → returns ""
2. Builds empty context
3. Returns to bot.py

**When storing turn (Step 8 in bot.py):**
1. Creates ConversationTurn object with all data
2. Adds to conversation_history list
3. Adds "Login failure" to customer_issues list (marked unresolved)
4. Adds "Login failure" to unresolved_followups list
5. Memory is now populated for next message!

**Memory state after first message:**
```python
# After add_conversation_turn()
conversation_history = [
    ConversationTurn(
        timestamp="2026-02-19T10:30:03.456",
        customer_message="I can't log into my account",
        bot_response="I'm sorry to hear you're having trouble...",
        issue_summary="Login failure",
        resolved=False,
        requires_followup=True
    )
]

customer_issues = [
    {
        "timestamp": "2026-02-19T10:30:03.456",
        "issue": "Login failure",
        "resolved": False,
        "context": "I can't log into my account"
    }
]

unresolved_followups = [
    {
        "timestamp": "2026-02-19T10:30:03.456",
        "issue": "Login failure",
        "last_response": "I'm sorry to hear you're having trouble..."
    }
]

# Memory summary returned to API
summary = {
    "total_conversations": 1,
    "total_issues": 1,
    "resolved_issues": 0,
    "unresolved_followups": 1,
    "unresolved_list": ["Login failure"]
}
```

---

### STEP 7: Backend - API Returns JSON Response (api.py)

**File:** `api.py` (continued)

```python
# Lines 68-73: Build and return response
        # After bot.chat() completes
        response = bot.chat(...)  # Returns bot response text
        memory = bot.get_memory_summary()  # Returns memory dict
        
        # Build JSON response
        return jsonify({
            'response': response,
            'memory': memory,
            'timestamp': datetime.now().isoformat()
        })
```

**HTTP Response:**
```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "response": "I'm sorry to hear you're having trouble accessing your account. Let me help you with that. First, let's try these steps:\n\n1. Clear your browser cache and cookies\n2. Try using incognito/private mode\n3. Check if your email is verified\n\nCan you tell me what error message you're seeing?",
  "memory": {
    "total_conversations": 1,
    "total_issues": 1,
    "resolved_issues": 0,
    "unresolved_followups": 1,
    "unresolved_list": ["Login failure"]
  },
  "timestamp": "2026-02-19T10:30:03.456789"
}
```

---

### STEP 8: Frontend - Process Response and Update UI (App.jsx)

**File:** `frontend/src/App.jsx` (continued)

```javascript
// Lines 64-78: Inside handleSendMessage()
      // API call returns
      const response = await chatAPI.sendMessage(...);
      
      // Response received:
      // {
      //   response: "I'm sorry to hear...",
      //   memory: { total_conversations: 1, ... },
      //   timestamp: "2026-02-19T10:30:03.456789"
      // }
      
      // Add bot response to messages
      addBotMessage(response.response);
      // messages state updated → React re-renders → MessageBubble appears
      
      // Update memory state
      setMemory(response.memory);
      // memory state updated → MemorySummary panel updates (if visible)
```

**State updates:**
```javascript
// Before API response
messages = [
  { id: 1708345200123, type: 'user', content: "I can't log into my account", ... }
]
isLoading = true
memory = null

// After API response
messages = [
  { id: 1708345200123, type: 'user', content: "I can't log into my account", ... },
  { id: 1708345203456, type: 'bot', content: "I'm sorry to hear you're having trouble...", ... }
]
isLoading = false
memory = {
  total_conversations: 1,
  total_issues: 1,
  resolved_issues: 0,
  unresolved_followups: 1,
  unresolved_list: ["Login failure"]
}
```

---

### STEP 9: Frontend - React Renders Updated UI

**File:** `frontend/src/components/MessageBubble.jsx`

```javascript
// Lines 1-5: Imports
import { Bot, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

function MessageBubble({ message }) {
  const isBot = message.type === 'bot';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString();

  return (
    <div className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-in fade-in`}>
      <div className={`flex items-start space-x-2 ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        
        {/* Avatar */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          isBot ? 'bg-primary-600' : 'bg-gray-700'
        }`}>
          {isBot ? <Bot className="h-5 w-5 text-white" /> : <User className="h-5 w-5 text-white" />}
        </div>

        {/* Message Content */}
        <div>
          <div className={`chat-message ${isBot ? 'bot-message' : 'user-message'}`}>
            {isBot ? (
              <ReactMarkdown>{message.content}</ReactMarkdown>
            ) : (
              <p>{message.content}</p>
            )}
          </div>
          <span className="text-xs text-gray-500">{formattedTime}</span>
        </div>
      </div>
    </div>
  );
}
```

**What happens here:**
1. React detects messages state changed
2. Triggers re-render of ChatWindow component
3. MessageBubble components render for each message
4. CSS animations trigger (fade-in, slide-in)
5. Auto-scroll to bottom via useRef
6. Loading indicator removed

**Visual result in browser:**

```
┌─────────────────────────────────────────────────────┐
│  Customer Support Bot                    [🧠][💾][🗑️]│
├─────────────────────────────────────────────────────┤
│                                                     │
│  [👤]  I can't log into my account                 │
│        10:30 AM                                     │
│                                                     │
│  [🤖]  I'm sorry to hear you're having trouble     │
│        accessing your account. Let me help you     │
│        with that. First, let's try these steps:    │
│                                                     │
│        1. Clear your browser cache and cookies     │
│        2. Try using incognito/private mode         │
│        3. Check if your email is verified          │
│                                                     │
│        Can you tell me what error message you're   │
│        seeing?                                      │
│        10:30 AM                                     │
│                                                     │
├─────────────────────────────────────────────────────┤
│  [Type your message here...]          [⚠️] [Send]  │
└─────────────────────────────────────────────────────┘
```

---

## 📊 Complete Data Flow Summary

### Request Data Transformation

```
1. USER INPUT (React State)
   ↓
   {
     inputValue: "I can't log into my account",
     issueSummary: "Login failure",
     requiresFollowup: true
   }

2. API REQUEST (HTTP JSON)
   ↓
   {
     "session_id": "session_1708345200_abc123",
     "message": "I can't log into my account",
     "issue_summary": "Login failure",
     "requires_followup": true
   }

3. BOT PROCESSING (Python Variables)
   ↓
   user_message = "I can't log into my account"
   issue_summary = "Login failure"
   requires_followup = True
   context = ""  # Empty on first message

4. AZURE OPENAI REQUEST (API Call)
   ↓
   {
     "model": "gpt-4.1",
     "messages": [
       {"role": "system", "content": "You are a helpful..."},
       {"role": "user", "content": "I can't log into my account"}
     ],
     "temperature": 0.7,
     "max_tokens": 500
   }

5. AZURE OPENAI RESPONSE
   ↓
   {
     "choices": [{
       "message": {
         "role": "assistant",
         "content": "I'm sorry to hear you're having trouble..."
       }
     }]
   }

6. MEMORY STORAGE (Python Objects)
   ↓
   ConversationTurn(
     timestamp="2026-02-19T10:30:03.456",
     customer_message="I can't log into my account",
     bot_response="I'm sorry to hear...",
     issue_summary="Login failure",
     resolved=False,
     requires_followup=True
   )

7. API RESPONSE (HTTP JSON)
   ↓
   {
     "response": "I'm sorry to hear...",
     "memory": {
       "total_conversations": 1,
       "total_issues": 1,
       "resolved_issues": 0,
       "unresolved_followups": 1,
       "unresolved_list": ["Login failure"]
     },
     "timestamp": "2026-02-19T10:30:03.456789"
   }

8. REACT STATE UPDATE
   ↓
   messages = [..., { type: 'bot', content: "I'm sorry...", ... }]
   memory = { total_conversations: 1, ... }
   isLoading = false

9. UI RENDER (DOM)
   ↓
   MessageBubble component with animations
```

---

## 🔍 Second Message Flow (Shows Context Working!)

**User sends follow-up:** "I tried that but still getting 'Invalid credentials' error"

### Key Difference: Context is Now Populated!

**In memory_manager.py get_relevant_context():**

```python
# This time, memory has data!
context_parts = []

# PRIORITY 1: Unresolved follow-ups
context_parts.append("""
⚠️ UNRESOLVED FOLLOW-UPS:
- Login failure (from 2026-02-19T10:30:03.456)
""")

# PRIORITY 2: Previous issues
context_parts.append("""
📋 PREVIOUS ISSUES:
- Login failure [❌ UNRESOLVED]
""")

# PRIORITY 3: Recent conversation
context_parts.append("""
💬 RECENT CONVERSATION:

Customer: I can't log into my account
Bot: I'm sorry to hear you're having trouble accessing your account...
""")

full_context = "\n".join(context_parts)
# Token count: ~150 tokens (well under 3000 limit)
return full_context
```

**Messages sent to GPT-4:**

```python
messages = [
    {
        "role": "system",
        "content": "You are a helpful customer support agent..."
    },
    {
        "role": "system",
        "content": """CONVERSATION CONTEXT:
⚠️ UNRESOLVED FOLLOW-UPS:
- Login failure (from 2026-02-19T10:30:03.456)

📋 PREVIOUS ISSUES:
- Login failure [❌ UNRESOLVED]

💬 RECENT CONVERSATION:
Customer: I can't log into my account
Bot: I'm sorry to hear you're having trouble accessing your account...
"""
    },
    {
        "role": "user",
        "content": "I tried that but still getting 'Invalid credentials' error"
    }
]
```

**GPT-4's Response (with context):**

"The 'Invalid credentials' error typically means one of these:

1. **Wrong password** - Try using the 'Forgot Password' link to reset
2. **Account locked** - After 3 failed attempts, accounts lock for 30 minutes
3. **Email not verified** - Check your email for verification link

Since you've tried clearing cache, let's reset your password. I'll send a reset link to your registered email. Can you confirm your email address?"

**Notice:** GPT-4 references "Since you've tried clearing cache" because it has the context!

---

## ⏱️ Performance Metrics

| Step | Time | Notes |
|------|------|-------|
| **Frontend render** | ~50ms | React re-render |
| **HTTP request** | ~10ms | Local network |
| **Flask processing** | ~5ms | Simple routing |
| **Memory retrieval** | ~2ms | In-memory lookup |
| **Token counting** | ~1ms | tiktoken is fast |
| **Azure OpenAI call** | **2-5 seconds** | ⚠️ Bottleneck |
| **Memory storage** | ~1ms | Append to list |
| **Response building** | ~2ms | JSON serialization |
| **Frontend update** | ~20ms | State update + render |
| **TOTAL** | **2-5 seconds** | Dominated by AI call |

**Note:** The Azure OpenAI API call is the bottleneck. Everything else is <100ms!

---

## 🎯 Key Takeaways

### What Makes This Special

1. **Selective Context Injection**
   - Not all context is sent to GPT-4
   - Priority-based selection
   - Token counting prevents overflow
   - Maintains conversation quality

2. **Persistent Memory**
   - Tracks issues across messages
   - Remembers resolved vs unresolved
   - Prioritizes follow-ups
   - Survives page refresh (with save/load)

3. **Session Management**
   - Multiple users simultaneously
   - Isolated memories
   - Unique session IDs
   - Server-side storage

4. **Real-time UI**
   - Optimistic updates
   - Smooth animations
   - Loading indicators
   - Error handling

5. **Full-Stack Integration**
   - Clean separation of concerns
   - RESTful API design
   - Type-safe data structures
   - Comprehensive error handling

### Interview Points for This Flow

- "The key innovation is in Step 6 - selective context injection with priority"
- "I use tiktoken for accurate token counting before sending to GPT-4"
- "Optimistic UI updates in Step 2 provide instant feedback"
- "Session management allows multiple concurrent users"
- "The bottleneck is the Azure OpenAI API at 2-5 seconds"
- "Everything else combined is under 100ms"

---

**This is the complete journey of one message through your full-stack application!** 🚀

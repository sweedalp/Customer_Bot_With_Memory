# 🤖 Customer Support Bot with Memory

A sophisticated customer support chatbot powered by Azure OpenAI (GPT-4) that maintains contextual memory across conversations. The bot remembers previous issues, tracks resolutions, and manages unresolved follow-ups intelligently.

## 🌐 Available Interfaces

This project includes **THREE ways** to interact with the bot:

1. **🎨 Web Interface (Recommended)** - Modern React + Tailwind CSS frontend
   - Beautiful, responsive design
   - Real-time chat with animations
   - Visual memory tracking
   - Save/load conversations
   - **Start:** See [QUICKSTART.md](QUICKSTART.md)

2. **💻 Command Line** - Interactive terminal interface
   - Simple text-based chat
   - Quick testing and development
   - **Start:** `python main.py`

3. **🔧 API** - RESTful Flask backend
   - Build your own frontend
   - Integrate with other systems
   - **Start:** `python api.py`

## 📋 Project Overview

This project demonstrates **context management in real systems** where memory isn't just stored—it's strategically managed, filtered, and applied to maintain conversation quality without overwhelming the model.

### What the Bot Remembers

- ✅ **Previous customer issues and their context**
- ✅ **Past responses and resolution attempts**
- ✅ **Unresolved follow-ups requiring attention**

### System Requirements

- ✅ **Memory persists across multiple requests**
- ✅ **Selective injection of relevant context only**

## 🎯 Features

### 1. **Intelligent Memory Management**
- Tracks all conversation turns with timestamps
- Maintains a history of customer issues
- Monitors unresolved follow-ups
- Automatically detects issue resolution

### 2. **Selective Context Injection**
- Prioritizes unresolved issues
- Limits context to avoid token overflow
- Uses token counting for precise management
- Injects only relevant conversation history

### 3. **Persistent Storage**
- Save conversations to JSON files
- Load previous conversation history
- Resume conversations seamlessly

### 4. **Smart Prioritization**
When context grows large, the bot prioritizes:
1. Unresolved follow-ups (highest priority)
2. Recent customer issues
3. Recent conversation turns

## 🚀 Getting Started

### Prerequisites

- Python 3.8 or higher
- Azure OpenAI account with GPT-4 deployment
- API credentials from Azure

### Installation

1. **Clone or download this project**

2. **Install dependencies:**
```bash
pip install -r requirements.txt
```

3. **Configure environment variables:**
   
   Edit the `.env` file with your Azure OpenAI credentials:
   ```
   AZURE_OPENAI_API_KEY=your_api_key_here
   AZURE_OPENAI_ENDPOINT=your_endpoint_here
   AZURE_DEPLOYMENT_NAME=your_deployment_name
   ```

## 💻 Usage

### Interactive Mode

Run the bot in interactive mode:

```bash
python bot.py
```

**Available commands:**
- Type your message to chat with the bot
- `summary` - View memory summary
- `clear` - Clear all memory
- `save` - Save conversation to file
- `load` - Load previous conversation
- `quit` - Exit the application

### Example Scenarios

Run pre-built example scenarios:

```bash
python examples.py
```

This demonstrates:
- Multiple issues with one customer
- Returning customer with previous context
- Complex multi-turn conversations
- Selective context injection with large memory

### Programmatic Usage

```python
from bot import CustomerSupportBot

# Initialize the bot
bot = CustomerSupportBot()

# Send a message
response = bot.chat(
    "I can't log into my account",
    issue_summary="Login issue",
    requires_followup=True
)

print(response)

# Get memory summary
summary = bot.get_memory_summary()
print(summary)

# Save conversation
bot.save_conversation("my_conversation.json")

# Load conversation later
bot.load_conversation("my_conversation.json")
```

## 📁 Project Structure

```
Customer_Bot_With_Memory/
│
├── bot.py                  # Main bot application
├── memory_manager.py       # Memory management system
├── examples.py            # Example usage scenarios
├── requirements.txt       # Python dependencies
├── .env                   # Environment variables (Azure credentials)
├── README.md             # This file
└── .gitignore           # Git ignore rules
```

## 🔧 How It Works

### Memory Manager (`memory_manager.py`)

The `MemoryManager` class handles all memory operations:

```python
class MemoryManager:
    - add_conversation_turn()      # Add new conversation
    - get_relevant_context()       # Retrieve selective context
    - mark_issue_resolved()        # Mark issues as resolved
    - get_summary()               # Get memory statistics
    - save_to_file()              # Persist to disk
    - load_from_file()            # Load from disk
```

**Key features:**
- Token counting with `tiktoken`
- Dataclass-based conversation turns
- Automatic context prioritization
- JSON serialization for persistence

### Customer Support Bot (`bot.py`)

The `CustomerSupportBot` class integrates Azure OpenAI with memory:

```python
class CustomerSupportBot:
    - chat()                      # Send message and get response
    - get_memory_summary()        # View memory state
    - save_conversation()         # Save to file
    - load_conversation()         # Load from file
    - clear_memory()             # Reset memory
```

**How chat works:**
1. Retrieve relevant context from memory
2. Build messages with system prompt + context + user message
3. Call Azure OpenAI API
4. Detect if issue is resolved
5. Store conversation turn in memory

## 🎓 Educational Value

This project demonstrates several important concepts:

### 1. **Context Window Management**
- Token counting and limits
- Selective context injection
- Priority-based memory retrieval

### 2. **Conversation State**
- Persistent memory across sessions
- Issue tracking and resolution
- Follow-up management

### 3. **Production Patterns**
- Environment variable configuration
- Error handling
- Structured data with dataclasses
- JSON serialization

### 4. **API Integration**
- Azure OpenAI client usage
- Message formatting
- Response processing

## 📊 Memory Summary Example

```
==================================================
📊 MEMORY SUMMARY
==================================================
Total Conversations: 5
Total Issues Tracked: 3
Resolved Issues: 1
Unresolved Follow-ups: 2

⚠️ Unresolved Issues:
  1. App crashes during photo upload
  2. Email notifications not working
==================================================
```

## 🔒 Security Notes

- Never commit your `.env` file with real credentials
- The `.gitignore` file prevents accidental commits
- Keep your Azure OpenAI API key secure
- Rotate keys regularly

## 🐛 Troubleshooting

### "Error communicating with Azure OpenAI"
- Check your API key and endpoint in `.env`
- Verify your deployment name is correct
- Ensure you have access to the deployment

### "Module not found"
- Run `pip install -r requirements.txt`
- Ensure you're using Python 3.8+

### Token limit exceeded
- Adjust `max_tokens` in `MemoryManager` initialization
- The system automatically prioritizes important context

## 📝 Assignment Requirements

This implementation satisfies all assignment requirements:

✅ **What the Bot Must Remember:**
- Previous customer issues and their context
- Past responses and resolution attempts
- Unresolved follow-ups requiring attention

✅ **System Requirements:**
- Memory persists across multiple requests (via save/load)
- Selective injection of relevant context only (token-aware prioritization)

## 🎯 Next Steps

To extend this project, consider:

1. **Vector Database Integration** - Use embeddings for semantic similarity
2. **Multi-customer Support** - Track multiple customer sessions
3. **Analytics Dashboard** - Visualize issue patterns
4. **Sentiment Analysis** - Detect customer satisfaction
5. **Automatic Issue Classification** - Categorize issues automatically

## 📚 Dependencies

- `openai>=1.12.0` - Azure OpenAI client
- `python-dotenv>=1.0.0` - Environment variable management
- `tiktoken>=0.5.2` - Token counting for GPT models

## 📄 License

This is an educational project for learning purposes.

## 🤝 Contributing

This is an assignment project, but suggestions are welcome!

---

**Happy Learning! 🎓**

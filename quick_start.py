"""
Quick Start Guide for Customer Support Bot with Memory
"""

# ============================================================================
# INSTALLATION
# ============================================================================

# Step 1: Install dependencies
# pip install -r requirements.txt

# Step 2: Configure .env file with your Azure OpenAI credentials
# (Already done - check .env file)


# ============================================================================
# RUNNING THE BOT
# ============================================================================

# Interactive mode (chat with the bot):
# python bot.py

# Run example scenarios:
# python examples.py


# ============================================================================
# BASIC USAGE EXAMPLE
# ============================================================================

from bot import CustomerSupportBot

# Initialize the bot
bot = CustomerSupportBot()

# Example 1: Simple conversation
response = bot.chat("I need help with my account")
print(response)

# Example 2: Track an issue that needs follow-up
response = bot.chat(
    "My payment didn't go through",
    issue_summary="Payment failure",
    requires_followup=True
)
print(response)

# Example 3: Get memory summary
summary = bot.get_memory_summary()
print(f"Total conversations: {summary['total_conversations']}")
print(f"Unresolved issues: {summary['unresolved_followups']}")

# Example 4: Save and load conversations
bot.save_conversation("backup.json")
# ... Later ...
bot.load_conversation("backup.json")


# ============================================================================
# KEY FEATURES
# ============================================================================

"""
1. MEMORY PERSISTENCE
   - Bot remembers all previous conversations
   - Tracks customer issues and their status
   - Monitors unresolved follow-ups

2. SELECTIVE CONTEXT INJECTION
   - Automatically selects relevant context
   - Prioritizes unresolved issues
   - Manages token limits intelligently

3. ISSUE TRACKING
   - Automatically detects resolved issues
   - Tracks what needs follow-up
   - Provides memory summaries

4. SAVE/LOAD CAPABILITY
   - Save conversations to JSON
   - Load previous sessions
   - Continue where you left off
"""


# ============================================================================
# INTERACTIVE MODE COMMANDS
# ============================================================================

"""
When running: python bot.py

Commands:
- Type your message     → Chat with the bot
- summary              → View memory summary
- clear                → Clear all memory
- save                 → Save conversation to file
- load                 → Load conversation from file
- quit                 → Exit the application
"""


# ============================================================================
# UNDERSTANDING THE MEMORY SYSTEM
# ============================================================================

"""
The bot maintains three types of memory:

1. Conversation History
   - Every turn in the conversation
   - Includes timestamps and metadata
   - Used for context awareness

2. Customer Issues
   - Summarized issues with status
   - Tracks resolved vs unresolved
   - Helps the bot reference past problems

3. Unresolved Follow-ups
   - High-priority items needing attention
   - Always injected into context
   - Ensures nothing is forgotten

When context grows large, the bot prioritizes:
1. Unresolved follow-ups (highest priority)
2. Recent customer issues
3. Recent conversation turns
"""


# ============================================================================
# EXAMPLE CONVERSATION FLOW
# ============================================================================

def example_flow():
    """Demonstrates a typical support conversation"""
    
    bot = CustomerSupportBot()
    
    # Customer reports an issue
    print("Customer:", "I can't access my dashboard")
    response = bot.chat(
        "I can't access my dashboard",
        issue_summary="Dashboard access issue",
        requires_followup=True
    )
    print("Bot:", response)
    print()
    
    # More details
    print("Customer:", "I'm getting a 403 error")
    response = bot.chat("I'm getting a 403 error")
    print("Bot:", response)
    print()
    
    # Resolution
    print("Customer:", "That worked! I can access it now. Thanks!")
    response = bot.chat("That worked! I can access it now. Thanks!")
    print("Bot:", response)
    print()
    
    # Check memory
    bot.display_memory_summary()


# ============================================================================
# TROUBLESHOOTING
# ============================================================================

"""
Common Issues:

1. "Error communicating with Azure OpenAI"
   → Check your .env file credentials
   → Verify API key, endpoint, and deployment name
   → Ensure you have access to the deployment

2. "ModuleNotFoundError"
   → Run: pip install -r requirements.txt
   → Ensure Python 3.8 or higher

3. Token limit exceeded
   → The system automatically manages this
   → Adjust max_tokens in MemoryManager if needed

4. Slow responses
   → Normal for first request (cold start)
   → Subsequent requests should be faster
"""


# ============================================================================
# NEXT STEPS
# ============================================================================

"""
To learn more:
1. Read README.md for comprehensive documentation
2. Run examples.py to see different scenarios
3. Explore memory_manager.py to understand the memory system
4. Examine bot.py to see Azure OpenAI integration

To customize:
- Modify system_prompt in bot.py for different bot personalities
- Adjust max_tokens in MemoryManager for more/less context
- Add custom memory filtering logic
- Implement additional metadata tracking
"""


if __name__ == "__main__":
    print(__doc__)
    print("\nRunning example flow...\n")
    example_flow()

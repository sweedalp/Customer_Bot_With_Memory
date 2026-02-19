"""
Main Entry Point for Customer Support Bot with Memory
Run this file to start the bot: python main.py
"""

from bot import CustomerSupportBot
import sys


def print_welcome():
    """Display welcome message and instructions"""
    print("\n" + "="*60)
    print("🤖 CUSTOMER SUPPORT BOT WITH MEMORY")
    print("="*60)
    print("\nThis bot remembers:")
    print("  ✓ Previous customer issues and context")
    print("  ✓ Past responses and resolution attempts")
    print("  ✓ Unresolved follow-ups requiring attention")
    print("\n" + "="*60)
    print("\nAVAILABLE COMMANDS:")
    print("  • Type your message    → Chat with the bot")
    print("  • 'summary'           → View memory summary")
    print("  • 'clear'             → Clear all memory")
    print("  • 'save'              → Save conversation to file")
    print("  • 'load'              → Load previous conversation")
    print("  • 'help'              → Show this help message")
    print("  • 'quit' or 'exit'    → Exit the application")
    print("="*60 + "\n")


def print_help():
    """Display detailed help information"""
    print("\n" + "="*60)
    print("📖 HELP - HOW TO USE THE BOT")
    print("="*60)
    print("""
BASIC USAGE:
  Just type your message and press Enter. The bot will respond
  and remember the conversation for future reference.

TRACKING ISSUES:
  The bot automatically tracks issues and their status. It
  prioritizes unresolved follow-ups when providing responses.

MEMORY FEATURES:
  • Conversation history is maintained across all interactions
  • Issues are tracked as resolved or unresolved
  • Context is selectively injected based on relevance
  • Token limits are managed automatically

SAVING CONVERSATIONS:
  Type 'save' to save the current conversation. You can load
  it later to continue where you left off.

EXAMPLES:
  You: "I can't log into my account"
  Bot: [Provides help and tracks the issue]
  
  You: "I also need help with billing"
  Bot: [Remembers previous issue while addressing new one]
  
  You: "The login issue is now fixed, thanks!"
  Bot: [Marks the login issue as resolved]

TIPS:
  • Be specific about your issues for better tracking
  • Use 'summary' to see what the bot remembers
  • Save conversations before 'clear' if you want to keep them
    """ + "="*60 + "\n")


def main():
    """Main application loop"""
    try:
        # Initialize the bot
        print("Initializing Customer Support Bot...")
        bot = CustomerSupportBot()
        print("✓ Bot initialized successfully!\n")
        
        # Show welcome message
        print_welcome()
        
        # Main conversation loop
        while True:
            try:
                # Get user input
                user_input = input("You: ").strip()
                
                # Handle empty input
                if not user_input:
                    continue
                
                # Handle commands
                if user_input.lower() in ['quit', 'exit', 'q']:
                    print("\n👋 Thank you for using Customer Support Bot!")
                    print("Have a great day!\n")
                    break
                
                elif user_input.lower() == 'help':
                    print_help()
                    continue
                
                elif user_input.lower() == 'summary':
                    bot.display_memory_summary()
                    continue
                
                elif user_input.lower() == 'clear':
                    confirm = input("Are you sure you want to clear all memory? (yes/no): ")
                    if confirm.lower() in ['yes', 'y']:
                        bot.clear_memory()
                        print("✓ Memory cleared successfully!\n")
                    else:
                        print("Operation cancelled.\n")
                    continue
                
                elif user_input.lower() == 'save':
                    filepath = input("Enter filename (default: conversation.json): ").strip()
                    filepath = filepath or "conversation.json"
                    try:
                        bot.save_conversation(filepath)
                        print(f"✓ Conversation saved to {filepath}\n")
                    except Exception as e:
                        print(f"❌ Error saving: {e}\n")
                    continue
                
                elif user_input.lower() == 'load':
                    filepath = input("Enter filename (default: conversation.json): ").strip()
                    filepath = filepath or "conversation.json"
                    try:
                        bot.load_conversation(filepath)
                        print(f"✓ Conversation loaded from {filepath}\n")
                    except FileNotFoundError:
                        print(f"❌ File '{filepath}' not found!\n")
                    except Exception as e:
                        print(f"❌ Error loading: {e}\n")
                    continue
                
                # Regular chat message
                print()  # Empty line before bot response
                response = bot.chat(user_input)
                print(f"Bot: {response}\n")
                
            except KeyboardInterrupt:
                print("\n\n👋 Interrupted. Exiting...")
                break
            
            except Exception as e:
                print(f"\n❌ Error: {e}\n")
                continue
    
    except Exception as e:
        print(f"\n❌ Failed to initialize bot: {e}")
        print("\nPlease check:")
        print("  1. requirements.txt dependencies are installed")
        print("  2. .env file has correct Azure OpenAI credentials")
        print("  3. Internet connection is available\n")
        sys.exit(1)


if __name__ == "__main__":
    main()

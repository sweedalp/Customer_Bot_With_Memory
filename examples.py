"""
Example usage scenarios for Customer Support Bot with Memory
Demonstrates key features: memory persistence, context injection, and follow-up tracking
"""

from bot import CustomerSupportBot
import time


def example_scenario_1():
    """
    Scenario 1: Multiple issues with one customer
    Demonstrates memory persistence and context awareness
    """
    print("\n" + "="*60)
    print("📝 SCENARIO 1: Multiple Issues with Context")
    print("="*60 + "\n")
    
    bot = CustomerSupportBot()
    
    # Issue 1: Login problem
    print("Customer: I can't log into my account. It says my password is wrong.")
    response = bot.chat(
        "I can't log into my account. It says my password is wrong.",
        issue_summary="Unable to login - password error",
        requires_followup=True
    )
    print(f"Bot: {response}\n")
    time.sleep(1)
    
    # Issue 2: Different issue while first is unresolved
    print("Customer: Also, I haven't received my order from last week.")
    response = bot.chat(
        "Also, I haven't received my order from last week.",
        issue_summary="Missing order from last week",
        requires_followup=True
    )
    print(f"Bot: {response}\n")
    time.sleep(1)
    
    # Follow-up on first issue
    print("Customer: I tried resetting my password and now I can log in. Thank you!")
    response = bot.chat(
        "I tried resetting my password and now I can log in. Thank you!"
    )
    print(f"Bot: {response}\n")
    
    # Show memory summary
    bot.display_memory_summary()
    
    # Save the conversation
    bot.save_conversation("scenario1_conversation.json")
    
    return bot


def example_scenario_2():
    """
    Scenario 2: Returning customer
    Demonstrates loading previous conversation and context continuity
    """
    print("\n" + "="*60)
    print("📝 SCENARIO 2: Returning Customer with Previous Context")
    print("="*60 + "\n")
    
    bot = CustomerSupportBot()
    
    # Load previous conversation
    print("Loading previous conversation...\n")
    try:
        bot.load_conversation("scenario1_conversation.json")
    except FileNotFoundError:
        print("⚠️ Previous conversation file not found. Run scenario 1 first.\n")
        return bot
    
    # Customer returns with follow-up
    print("Customer: Hi, following up on my missing order. Has there been any update?")
    response = bot.chat(
        "Hi, following up on my missing order. Has there been any update?"
    )
    print(f"Bot: {response}\n")
    time.sleep(1)
    
    # Issue gets resolved
    print("Customer: Great! I just received the package. Thanks for your help!")
    response = bot.chat(
        "Great! I just received the package. Thanks for your help!"
    )
    print(f"Bot: {response}\n")
    
    # Show updated memory
    bot.display_memory_summary()
    
    return bot


def example_scenario_3():
    """
    Scenario 3: Complex multi-turn conversation
    Demonstrates selective context injection and memory management
    """
    print("\n" + "="*60)
    print("📝 SCENARIO 3: Complex Support Conversation")
    print("="*60 + "\n")
    
    bot = CustomerSupportBot()
    
    conversations = [
        {
            "message": "My app keeps crashing when I try to upload photos.",
            "summary": "App crashes during photo upload",
            "followup": True
        },
        {
            "message": "I'm using an iPhone 12 with iOS 17.",
            "summary": None,
            "followup": False
        },
        {
            "message": "I tried that but it's still not working. The app just freezes.",
            "summary": None,
            "followup": True
        },
        {
            "message": "Actually, I also noticed my subscription was charged twice this month.",
            "summary": "Double charged for subscription",
            "followup": True
        },
        {
            "message": "Yes, I can see the refund now. But the app is still crashing.",
            "summary": None,
            "followup": True
        }
    ]
    
    for i, conv in enumerate(conversations, 1):
        print(f"Customer: {conv['message']}")
        response = bot.chat(
            conv['message'],
            issue_summary=conv['summary'],
            requires_followup=conv['followup']
        )
        print(f"Bot: {response}\n")
        time.sleep(1)
    
    # Show comprehensive memory summary
    bot.display_memory_summary()
    
    return bot


def demonstrate_token_management():
    """
    Demonstrates selective context injection when memory grows large
    """
    print("\n" + "="*60)
    print("📝 DEMONSTRATING: Selective Context Injection")
    print("="*60 + "\n")
    
    bot = CustomerSupportBot()
    
    # Simulate many conversations
    print("Simulating multiple conversation turns...\n")
    
    issues = [
        "Can't access my dashboard",
        "Payment method not updating",
        "Email notifications not working",
        "Profile picture won't upload",
        "Two-factor authentication issues"
    ]
    
    for issue in issues:
        print(f"Customer: {issue}")
        response = bot.chat(
            issue,
            issue_summary=issue,
            requires_followup=True
        )
        print(f"Bot: {response[:100]}...\n")
        time.sleep(0.5)
    
    print("\n💡 With many issues, the bot prioritizes:")
    print("   1. Unresolved follow-ups (highest priority)")
    print("   2. Recent issues")
    print("   3. Recent conversation turns\n")
    
    bot.display_memory_summary()


def main():
    """Run all example scenarios"""
    print("\n" + "="*60)
    print("🤖 CUSTOMER SUPPORT BOT - EXAMPLE SCENARIOS")
    print("="*60)
    
    # Run scenarios
    try:
        example_scenario_1()
        input("\nPress Enter to continue to Scenario 2...")
        
        example_scenario_2()
        input("\nPress Enter to continue to Scenario 3...")
        
        example_scenario_3()
        input("\nPress Enter to see token management demo...")
        
        demonstrate_token_management()
        
        print("\n" + "="*60)
        print("✅ All scenarios completed successfully!")
        print("="*60 + "\n")
        
    except KeyboardInterrupt:
        print("\n\nExamples interrupted by user.")
    except Exception as e:
        print(f"\n❌ Error: {e}")


if __name__ == "__main__":
    main()

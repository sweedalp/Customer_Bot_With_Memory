"""
Customer Support Bot with Memory
Uses Azure OpenAI and maintains conversation context across multiple requests
"""

import os
from openai import AzureOpenAI
from dotenv import load_dotenv
from memory_manager import MemoryManager
from typing import Optional


class CustomerSupportBot:
    """
    Customer support bot with persistent memory.
    Remembers previous issues, responses, and unresolved follow-ups.
    """
    
    def __init__(self):
        """Initialize the bot with Azure OpenAI and memory management"""
        # Load environment variables
        load_dotenv()
        
        # Initialize Azure OpenAI client
        self.client = AzureOpenAI(
            api_key=os.getenv("AZURE_OPENAI_API_KEY"),
            api_version="2024-02-15-preview",
            azure_endpoint=os.getenv("AZURE_OPENAI_ENDPOINT")
        )
        
        self.deployment_name = os.getenv("AZURE_DEPLOYMENT_NAME")
        
        # Initialize memory manager
        self.memory = MemoryManager(max_tokens=3000, model="gpt-4")
        
        # System prompt for the bot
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
    
    def chat(
        self,
        user_message: str,
        issue_summary: Optional[str] = None,
        requires_followup: bool = False
    ) -> str:
        """
        Send a message to the bot and get a response.
        
        Args:
            user_message: The customer's message
            issue_summary: Optional brief summary of the issue
            requires_followup: Whether this issue requires follow-up
            
        Returns:
            The bot's response
        """
        # Get relevant context from memory
        context = self.memory.get_relevant_context(user_message)
        
        # Prepare messages for the API
        messages = [
            {"role": "system", "content": self.system_prompt}
        ]
        
        # Add context if available
        if context:
            messages.append({
                "role": "system",
                "content": f"CONVERSATION CONTEXT:\n{context}"
            })
        
        # Add current user message
        messages.append({"role": "user", "content": user_message})
        
        # Get response from Azure OpenAI
        try:
            response = self.client.chat.completions.create(
                model=self.deployment_name,
                messages=messages,
                temperature=0.7,
                max_tokens=500
            )
            
            bot_response = response.choices[0].message.content
            
            # Detect if issue is resolved from bot's response
            resolved = any(word in bot_response.lower() for word in [
                'resolved', 'fixed', 'solved', 'completed', 'success'
            ])
            
            # Add to memory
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
    
    def get_memory_summary(self):
        """Get a summary of the bot's memory"""
        return self.memory.get_summary()
    
    def mark_issue_resolved(self, issue_index: int):
        """Mark a specific issue as resolved"""
        self.memory.mark_issue_resolved(issue_index)
    
    def save_conversation(self, filepath: str):
        """Save conversation history to file"""
        self.memory.save_to_file(filepath)
        print(f"Conversation saved to {filepath}")
    
    def load_conversation(self, filepath: str):
        """Load conversation history from file"""
        self.memory.load_from_file(filepath)
        print(f"Conversation loaded from {filepath}")
    
    def clear_memory(self):
        """Clear all conversation memory"""
        self.memory.clear_memory()
        print("Memory cleared")
    
    def display_memory_summary(self):
        """Display a formatted summary of the current memory"""
        summary = self.get_memory_summary()
        
        print("\n" + "="*50)
        print("📊 MEMORY SUMMARY")
        print("="*50)
        print(f"Total Conversations: {summary['total_conversations']}")
        print(f"Total Issues Tracked: {summary['total_issues']}")
        print(f"Resolved Issues: {summary['resolved_issues']}")
        print(f"Unresolved Follow-ups: {summary['unresolved_followups']}")
        
        if summary['unresolved_list']:
            print("\n⚠️ Unresolved Issues:")
            for i, issue in enumerate(summary['unresolved_list'], 1):
                print(f"  {i}. {issue}")
        
        print("="*50 + "\n")


def main():
    """Example usage of the Customer Support Bot"""
    print("🤖 Customer Support Bot with Memory")
    print("="*50)
    
    bot = CustomerSupportBot()
    
    print("\nType 'quit' to exit")
    print("Type 'summary' to see memory summary")
    print("Type 'clear' to clear memory")
    print("Type 'save' to save conversation")
    print("Type 'load' to load conversation\n")
    
    while True:
        user_input = input("You: ").strip()
        
        if not user_input:
            continue
        
        if user_input.lower() == 'quit':
            print("Goodbye! 👋")
            break
        
        if user_input.lower() == 'summary':
            bot.display_memory_summary()
            continue
        
        if user_input.lower() == 'clear':
            bot.clear_memory()
            continue
        
        if user_input.lower() == 'save':
            filepath = input("Enter filepath (default: conversation.json): ").strip()
            filepath = filepath or "conversation.json"
            bot.save_conversation(filepath)
            continue
        
        if user_input.lower() == 'load':
            filepath = input("Enter filepath (default: conversation.json): ").strip()
            filepath = filepath or "conversation.json"
            try:
                bot.load_conversation(filepath)
            except FileNotFoundError:
                print("File not found!")
            continue
        
        # Get bot response
        response = bot.chat(user_input)
        print(f"\nBot: {response}\n")


if __name__ == "__main__":
    main()

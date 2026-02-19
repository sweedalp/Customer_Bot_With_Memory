"""
Memory Manager for Customer Support Bot
Handles conversation history, context retrieval, and selective injection
"""

import json
import datetime
from typing import List, Dict, Optional
from dataclasses import dataclass, asdict
import tiktoken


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


class MemoryManager:
    """
    Manages conversation memory with selective context injection.
    Tracks customer issues, responses, and unresolved follow-ups.
    """
    
    def __init__(self, max_tokens: int = 3000, model: str = "gpt-4"):
        """
        Initialize the memory manager.
        
        Args:
            max_tokens: Maximum tokens to use for context injection
            model: Model name for token counting
        """
        self.max_tokens = max_tokens
        self.conversation_history: List[ConversationTurn] = []
        self.customer_issues: List[Dict] = []
        self.unresolved_followups: List[Dict] = []
        
        try:
            self.encoding = tiktoken.encoding_for_model(model)
        except KeyError:
            self.encoding = tiktoken.get_encoding("cl100k_base")
    
    def add_conversation_turn(
        self,
        customer_message: str,
        bot_response: str,
        issue_summary: Optional[str] = None,
        resolved: bool = False,
        requires_followup: bool = False
    ):
        """Add a new conversation turn to memory"""
        turn = ConversationTurn(
            timestamp=datetime.datetime.now().isoformat(),
            customer_message=customer_message,
            bot_response=bot_response,
            issue_summary=issue_summary,
            resolved=resolved,
            requires_followup=requires_followup
        )
        
        self.conversation_history.append(turn)
        
        # Track issues
        if issue_summary:
            self.customer_issues.append({
                "timestamp": turn.timestamp,
                "issue": issue_summary,
                "resolved": resolved,
                "context": customer_message
            })
        
        # Track unresolved follow-ups
        if requires_followup and not resolved:
            self.unresolved_followups.append({
                "timestamp": turn.timestamp,
                "issue": issue_summary or customer_message[:100],
                "last_response": bot_response
            })
    
    def get_relevant_context(self, current_message: str) -> str:
        """
        Retrieve relevant context for the current message.
        Uses selective injection based on token limits.
        
        Args:
            current_message: The current customer message
            
        Returns:
            Formatted context string
        """
        context_parts = []
        
        # Always include unresolved follow-ups
        if self.unresolved_followups:
            followup_text = "⚠️ UNRESOLVED FOLLOW-UPS:\n"
            for followup in self.unresolved_followups[-3:]:  # Last 3
                followup_text += f"- {followup['issue']} (from {followup['timestamp']})\n"
            context_parts.append(followup_text)
        
        # Include recent customer issues
        if self.customer_issues:
            issues_text = "\n📋 PREVIOUS ISSUES:\n"
            for issue in self.customer_issues[-5:]:  # Last 5 issues
                status = "✅ RESOLVED" if issue['resolved'] else "❌ UNRESOLVED"
                issues_text += f"- {issue['issue']} [{status}]\n"
            context_parts.append(issues_text)
        
        # Include recent conversation history (selective based on tokens)
        if self.conversation_history:
            history_text = "\n💬 RECENT CONVERSATION:\n"
            recent_turns = self.conversation_history[-3:]  # Last 3 turns
            
            for turn in recent_turns:
                history_text += f"\nCustomer: {turn.customer_message}\n"
                history_text += f"Bot: {turn.bot_response}\n"
            
            context_parts.append(history_text)
        
        # Combine and check token limit
        full_context = "\n".join(context_parts)
        token_count = len(self.encoding.encode(full_context))
        
        # If exceeds limit, prioritize unresolved issues
        if token_count > self.max_tokens:
            priority_context = []
            if self.unresolved_followups:
                priority_context.append(context_parts[0])  # Unresolved follow-ups
            if self.customer_issues:
                priority_context.append(context_parts[1])  # Issues
            full_context = "\n".join(priority_context)
        
        return full_context
    
    def mark_issue_resolved(self, issue_index: int):
        """Mark a specific issue as resolved"""
        if 0 <= issue_index < len(self.customer_issues):
            self.customer_issues[issue_index]['resolved'] = True
            # Remove from unresolved follow-ups
            issue = self.customer_issues[issue_index]
            self.unresolved_followups = [
                f for f in self.unresolved_followups 
                if f['issue'] != issue['issue']
            ]
    
    def get_summary(self) -> Dict:
        """Get a summary of the current memory state"""
        return {
            "total_conversations": len(self.conversation_history),
            "total_issues": len(self.customer_issues),
            "resolved_issues": sum(1 for issue in self.customer_issues if issue['resolved']),
            "unresolved_followups": len(self.unresolved_followups),
            "unresolved_list": [f['issue'] for f in self.unresolved_followups]
        }
    
    def save_to_file(self, filepath: str):
        """Save memory to a JSON file"""
        data = {
            "conversation_history": [turn.to_dict() for turn in self.conversation_history],
            "customer_issues": self.customer_issues,
            "unresolved_followups": self.unresolved_followups
        }
        
        with open(filepath, 'w') as f:
            json.dump(data, f, indent=2)
    
    def load_from_file(self, filepath: str):
        """Load memory from a JSON file"""
        with open(filepath, 'r') as f:
            data = json.load(f)
        
        self.conversation_history = [
            ConversationTurn(**turn) for turn in data.get('conversation_history', [])
        ]
        self.customer_issues = data.get('customer_issues', [])
        self.unresolved_followups = data.get('unresolved_followups', [])
    
    def clear_memory(self):
        """Clear all memory"""
        self.conversation_history.clear()
        self.customer_issues.clear()
        self.unresolved_followups.clear()

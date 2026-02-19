import { useRef, useEffect, useState } from 'react';
import { Send, AlertCircle, CheckCircle } from 'lucide-react';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';

function ChatWindow({ messages, isLoading, onSendMessage }) {
  const [inputValue, setInputValue] = useState('');
  const [issueSummary, setIssueSummary] = useState('');
  const [requiresFollowup, setRequiresFollowup] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    onSendMessage(inputValue, issueSummary || null, requiresFollowup);
    
    // Reset form
    setInputValue('');
    setIssueSummary('');
    setRequiresFollowup(false);
    setShowAdvanced(false);
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && !isLoading && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center max-w-md">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Send className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Start a Conversation
              </h3>
              <p className="text-gray-600 mb-4">
                I'm here to help! Tell me about any issues you're experiencing,
                and I'll remember our conversation for future reference.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-left">
                <h4 className="font-medium text-blue-900 mb-2">💡 Tips:</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• I remember previous conversations</li>
                  <li>• I track your issues and their status</li>
                  <li>• I prioritize unresolved follow-ups</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 bg-white p-4">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          {/* Advanced Options */}
          {showAdvanced && (
            <div className="mb-3 p-3 bg-gray-50 rounded-lg space-y-2 animate-in fade-in slide-in-from-bottom-2">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Issue Summary (optional)
                </label>
                <input
                  type="text"
                  value={issueSummary}
                  onChange={(e) => setIssueSummary(e.target.value)}
                  placeholder="Brief description of the issue..."
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
              </div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={requiresFollowup}
                  onChange={(e) => setRequiresFollowup(e.target.checked)}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="text-xs text-gray-700">
                  This issue requires follow-up
                </span>
              </label>
            </div>
          )}

          {/* Input Row */}
          <div className="flex items-end space-x-2">
            <div className="flex-1">
              <textarea
                ref={inputRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message here..."
                rows="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                style={{ maxHeight: '120px', minHeight: '50px' }}
              />
            </div>
            
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className={`px-4 py-3 rounded-lg transition-colors ${
                showAdvanced
                  ? 'bg-primary-100 text-primary-700'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Advanced options"
            >
              <AlertCircle className="h-5 w-5" />
            </button>
            
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className="btn-primary flex items-center space-x-2 px-6 py-3"
            >
              <Send className="h-5 w-5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>

          {/* Helper Text */}
          <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
            <span>Press Enter to send, Shift+Enter for new line</span>
            {inputValue.length > 0 && (
              <span>{inputValue.length} characters</span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChatWindow;

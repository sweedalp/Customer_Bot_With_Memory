import { Bot } from 'lucide-react';

function TypingIndicator() {
  return (
    <div className="flex justify-start animate-in fade-in">
      <div className="flex items-start space-x-2 max-w-3xl">
        {/* Avatar */}
        <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-primary-600">
          <Bot className="h-5 w-5 text-white" />
        </div>

        {/* Typing Animation */}
        <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
            <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TypingIndicator;

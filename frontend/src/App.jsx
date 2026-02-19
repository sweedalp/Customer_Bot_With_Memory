import { useState, useEffect, useRef } from 'react';
import { Bot, MessageSquare, Brain, Save, Upload, Trash2, Menu, X, Info } from 'lucide-react';
import ChatWindow from './components/ChatWindow';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MemorySummary from './components/MemorySummary';
import SaveLoadModal from './components/SaveLoadModal';
import { chatAPI } from './utils/api';

function App() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [memory, setMemory] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showMemory, setShowMemory] = useState(false);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [error, setError] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('checking');

  useEffect(() => {
    // Check API connection on mount
    checkConnection();
    // Add welcome message
    addBotMessage("👋 Hello! I'm your Customer Support Bot with Memory. I remember our previous conversations and can help you with your issues. How can I assist you today?");
  }, []);

  const checkConnection = async () => {
    try {
      await chatAPI.healthCheck();
      setConnectionStatus('connected');
    } catch (error) {
      setConnectionStatus('disconnected');
      setError('Unable to connect to bot server. Please ensure the Flask backend is running.');
    }
  };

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

  const handleSendMessage = async (message, issuesSummary, requiresFollowup) => {
    if (!message.trim() || isLoading) return;

    // Add user message to chat
    addUserMessage(message);
    setIsLoading(true);
    setError(null);

    try {
      // Send to API
      const response = await chatAPI.sendMessage(message, issuesSummary, requiresFollowup);
      
      // Add bot response
      addBotMessage(response.response);
      
      // Update memory
      setMemory(response.memory);
      
    } catch (error) {
      console.error('Error sending message:', error);
      setError(error.response?.data?.error || 'Failed to send message. Please try again.');
      addBotMessage("I apologize, but I encountered an error processing your message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearMemory = async () => {
    if (!confirm('Are you sure you want to clear all memory? This action cannot be undone.')) {
      return;
    }

    try {
      await chatAPI.clearMemory();
      setMemory(null);
      setMessages([]);
      addBotMessage("Memory cleared. Let's start fresh! How can I help you?");
      setError(null);
    } catch (error) {
      console.error('Error clearing memory:', error);
      setError('Failed to clear memory. Please try again.');
    }
  };

  const handleSaveConversation = async (filename) => {
    try {
      const response = await chatAPI.saveConversation(filename);
      alert(`Conversation saved successfully as ${response.filename}`);
      setShowSaveModal(false);
    } catch (error) {
      console.error('Error saving conversation:', error);
      setError('Failed to save conversation. Please try again.');
    }
  };

  const handleLoadConversation = async (filename) => {
    try {
      const response = await chatAPI.loadConversation(filename);
      
      // Clear current messages and add loaded info
      setMessages([]);
      addBotMessage(`📂 Conversation loaded from ${filename}. I remember our previous discussion!`);
      
      // Update memory
      setMemory(response.memory);
      setShowLoadModal(false);
      setError(null);
    } catch (error) {
      console.error('Error loading conversation:', error);
      setError(error.response?.data?.error || 'Failed to load conversation.');
    }
  };

  const handleRefreshMemory = async () => {
    try {
      const response = await chatAPI.getMemorySummary();
      setMemory(response.summary);
    } catch (error) {
      console.error('Error refreshing memory:', error);
      setError('Failed to refresh memory summary.');
    }
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50">
      {/* Header */}
      <Header
        connectionStatus={connectionStatus}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        onShowMemory={() => setShowMemory(!showMemory)}
        onSave={() => setShowSaveModal(true)}
        onLoad={() => setShowLoadModal(true)}
        onClear={handleClearMemory}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          memory={memory}
          onRefreshMemory={handleRefreshMemory}
        />

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Error Banner */}
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mx-4 mt-4 rounded-r-lg animate-in fade-in">
              <div className="flex items-start">
                <Info className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-red-700">{error}</p>
                  <button
                    onClick={() => setError(null)}
                    className="text-xs text-red-600 hover:text-red-800 mt-1 underline"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Chat Window */}
          <ChatWindow
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
        </div>

        {/* Memory Summary Panel */}
        {showMemory && (
          <MemorySummary
            memory={memory}
            onClose={() => setShowMemory(false)}
            onRefresh={handleRefreshMemory}
          />
        )}
      </div>

      {/* Modals */}
      {showSaveModal && (
        <SaveLoadModal
          mode="save"
          onClose={() => setShowSaveModal(false)}
          onConfirm={handleSaveConversation}
        />
      )}

      {showLoadModal && (
        <SaveLoadModal
          mode="load"
          onClose={() => setShowLoadModal(false)}
          onConfirm={handleLoadConversation}
        />
      )}
    </div>
  );
}

export default App;

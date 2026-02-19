import { Bot, Menu, Save, Upload, Trash2, Brain, Wifi, WifiOff } from 'lucide-react';

function Header({ connectionStatus, onMenuClick, onShowMemory, onSave, onLoad, onClear }) {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left: Logo and Title */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6 text-gray-600" />
            </button>
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Customer Support Bot
                </h1>
                <p className="text-xs text-gray-500 hidden sm:block">
                  AI Assistant with Memory
                </p>
              </div>
            </div>
          </div>

          {/* Right: Actions and Status */}
          <div className="flex items-center space-x-2">
            {/* Connection Status */}
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-gray-50">
              {connectionStatus === 'connected' ? (
                <>
                  <Wifi className="h-4 w-4 text-green-500" />
                  <span className="text-xs font-medium text-green-700">Connected</span>
                </>
              ) : connectionStatus === 'disconnected' ? (
                <>
                  <WifiOff className="h-4 w-4 text-red-500" />
                  <span className="text-xs font-medium text-red-700">Disconnected</span>
                </>
              ) : (
                <>
                  <div className="h-4 w-4 border-2 border-gray-300 border-t-primary-600 rounded-full animate-spin" />
                  <span className="text-xs font-medium text-gray-700">Checking...</span>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <button
              onClick={onShowMemory}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="View Memory"
            >
              <Brain className="h-5 w-5 text-gray-600" />
            </button>
            
            <button
              onClick={onSave}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Save Conversation"
            >
              <Save className="h-5 w-5 text-gray-600" />
            </button>
            
            <button
              onClick={onLoad}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Load Conversation"
            >
              <Upload className="h-5 w-5 text-gray-600" />
            </button>
            
            <button
              onClick={onClear}
              className="p-2 hover:bg-red-50 rounded-lg transition-colors"
              title="Clear Memory"
            >
              <Trash2 className="h-5 w-5 text-red-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

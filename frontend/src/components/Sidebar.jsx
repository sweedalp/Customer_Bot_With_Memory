import { X, Brain, MessageSquare, Info, RefreshCw } from 'lucide-react';

function Sidebar({ isOpen, onClose, memory, onRefreshMemory }) {
  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden animate-in fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:relative inset-y-0 left-0 z-50
          w-80 bg-white border-r border-gray-200 shadow-lg
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col">
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                <Brain className="h-5 w-5 text-primary-600" />
                <span>Quick Info</span>
              </h2>
              <button
                onClick={onClose}
                className="lg:hidden p-1 hover:bg-gray-100 rounded transition-colors"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {/* Memory Stats Card */}
            {memory && (
              <div className="card p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900 text-sm">
                    Memory Stats
                  </h3>
                  <button
                    onClick={onRefreshMemory}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title="Refresh"
                  >
                    <RefreshCw className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Conversations:</span>
                    <span className="badge badge-info">{memory.total_conversations || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Total Issues:</span>
                    <span className="badge badge-info">{memory.total_issues || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Resolved:</span>
                    <span className="badge badge-success">{memory.resolved_issues || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-600">Follow-ups:</span>
                    <span className="badge badge-warning">{memory.unresolved_followups || 0}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Features Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Info className="h-5 w-5 text-blue-600" />
                <h3 className="font-semibold text-blue-900 text-sm">
                  Bot Features
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-blue-800">
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Remembers all conversations</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Tracks issues and their status</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Prioritizes unresolved follow-ups</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Context-aware responses</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-blue-600 flex-shrink-0">✓</span>
                  <span>Save & load conversations</span>
                </li>
              </ul>
            </div>

            {/* Tips Card */}
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <MessageSquare className="h-5 w-5 text-purple-600" />
                <h3 className="font-semibold text-purple-900 text-sm">
                  Usage Tips
                </h3>
              </div>
              <ul className="space-y-2 text-xs text-purple-800">
                <li>💡 Be specific about your issues</li>
                <li>🔍 Use the advanced options to track issues</li>
                <li>💾 Save conversations for later reference</li>
                <li>🧹 Clear memory to start fresh</li>
                <li>📊 Check memory to see what's tracked</li>
              </ul>
            </div>

            {/* Keyboard Shortcuts Card */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 text-sm mb-3">
                ⌨️ Keyboard Shortcuts
              </h3>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Send message:</span>
                  <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded text-xs">
                    Enter
                  </kbd>
                </div>
                <div className="flex justify-between">
                  <span>New line:</span>
                  <kbd className="px-2 py-0.5 bg-white border border-gray-300 rounded text-xs">
                    Shift+Enter
                  </kbd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

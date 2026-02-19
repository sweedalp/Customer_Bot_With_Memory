import { X, Brain, RefreshCw, CheckCircle, AlertCircle, Clock } from 'lucide-react';

function MemorySummary({ memory, onClose, onRefresh }) {
  return (
    <div className="w-full lg:w-96 bg-white border-l border-gray-200 shadow-lg overflow-hidden animate-in fade-in slide-in-from-right">
      {/* Header */}
      <div className="bg-primary-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5" />
            <h2 className="font-semibold">Memory Summary</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onRefresh}
              className="p-1 hover:bg-primary-700 rounded transition-colors"
              title="Refresh"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1 hover:bg-primary-700 rounded transition-colors"
              title="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
        {!memory ? (
          <div className="text-center py-8 text-gray-500">
            <Brain className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No memory data available yet.</p>
            <p className="text-sm mt-2">Start a conversation to build memory.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-xs font-medium text-blue-900">Conversations</span>
                </div>
                <p className="text-2xl font-bold text-blue-900">
                  {memory.total_conversations || 0}
                </p>
              </div>

              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <AlertCircle className="h-4 w-4 text-purple-600" />
                  <span className="text-xs font-medium text-purple-900">Total Issues</span>
                </div>
                <p className="text-2xl font-bold text-purple-900">
                  {memory.total_issues || 0}
                </p>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-xs font-medium text-green-900">Resolved</span>
                </div>
                <p className="text-2xl font-bold text-green-900">
                  {memory.resolved_issues || 0}
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-1">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="text-xs font-medium text-yellow-900">Follow-ups</span>
                </div>
                <p className="text-2xl font-bold text-yellow-900">
                  {memory.unresolved_followups || 0}
                </p>
              </div>
            </div>

            {/* Unresolved Issues List */}
            {memory.unresolved_list && memory.unresolved_list.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600" />
                  <h3 className="font-semibold text-yellow-900">
                    ⚠️ Unresolved Issues
                  </h3>
                </div>
                <ul className="space-y-2">
                  {memory.unresolved_list.map((issue, index) => (
                    <li
                      key={index}
                      className="bg-white rounded-lg p-3 shadow-sm border border-yellow-200"
                    >
                      <div className="flex items-start space-x-2">
                        <span className="flex-shrink-0 w-5 h-5 bg-yellow-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {index + 1}
                        </span>
                        <p className="text-sm text-gray-800 flex-1">{issue}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Empty State for Resolved Issues */}
            {memory.unresolved_followups === 0 && memory.total_issues > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                <CheckCircle className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-green-900">
                  🎉 All issues resolved!
                </p>
                <p className="text-xs text-green-700 mt-1">
                  Great job addressing all customer concerns.
                </p>
              </div>
            )}

            {/* Info Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                📊 Memory Insights
              </h3>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Context is selectively injected based on relevance</li>
                <li>• Unresolved issues get highest priority</li>
                <li>• Memory persists across conversations</li>
                <li>• Token limits are managed automatically</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MemorySummary;

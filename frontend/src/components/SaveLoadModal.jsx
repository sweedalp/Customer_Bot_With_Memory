import { useState, useEffect } from 'react';
import { X, Save, Upload, File, Clock, Loader } from 'lucide-react';
import { chatAPI } from '../utils/api';

function SaveLoadModal({ mode, onClose, onConfirm }) {
  const [filename, setFilename] = useState('');
  const [savedFiles, setSavedFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const isSaveMode = mode === 'save';

  useEffect(() => {
    if (!isSaveMode) {
      loadFileList();
    }
  }, [isSaveMode]);

  const loadFileList = async () => {
    setIsLoading(true);
    try {
      const response = await chatAPI.listConversations();
      setSavedFiles(response.files || []);
    } catch (error) {
      console.error('Error loading file list:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSaveMode) {
      onConfirm(filename || null);
    } else {
      if (selectedFile) {
        onConfirm(selectedFile);
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-in fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="bg-primary-600 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {isSaveMode ? (
              <>
                <Save className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Save Conversation</h2>
              </>
            ) : (
              <>
                <Upload className="h-5 w-5" />
                <h2 className="text-lg font-semibold">Load Conversation</h2>
              </>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-primary-700 rounded transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(80vh - 140px)' }}>
          {isSaveMode ? (
            // Save Mode
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filename (optional)
                </label>
                <input
                  type="text"
                  value={filename}
                  onChange={(e) => setFilename(e.target.value)}
                  placeholder="Leave empty for auto-generated name"
                  className="input-primary"
                />
                <p className="text-xs text-gray-500 mt-2">
                  If left empty, a filename will be generated with the current date and time.
                </p>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-medium text-blue-900 mb-2 text-sm">
                  💡 About Saving
                </h3>
                <ul className="text-xs text-blue-800 space-y-1">
                  <li>• Saves all conversation history</li>
                  <li>• Preserves memory and issue tracking</li>
                  <li>• Can be loaded later to continue the conversation</li>
                  <li>• Stored in JSON format</li>
                </ul>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  <Save className="h-4 w-4 inline mr-2" />
                  Save Conversation
                </button>
              </div>
            </form>
          ) : (
            // Load Mode
            <div className="space-y-4">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader className="h-8 w-8 text-primary-600 animate-spin" />
                </div>
              ) : savedFiles.length === 0 ? (
                <div className="text-center py-12">
                  <File className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-2">No saved conversations found</p>
                  <p className="text-sm text-gray-500">
                    Save a conversation first to see it here.
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-600">
                    Select a conversation to load:
                  </p>
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {savedFiles.map((file) => (
                      <button
                        key={file.filename}
                        onClick={() => setSelectedFile(file.filename)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          selectedFile === file.filename
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <File className="h-4 w-4 text-gray-600" />
                              <span className="font-medium text-gray-900 text-sm">
                                {file.filename}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              <span className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{formatDate(file.modified)}</span>
                              </span>
                              <span>{formatFileSize(file.size)}</span>
                            </div>
                          </div>
                          {selectedFile === file.filename && (
                            <div className="ml-2">
                              <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center">
                                <svg
                                  className="w-3 h-3 text-white"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                              </div>
                            </div>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </>
              )}

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!selectedFile}
                  className="btn-primary"
                >
                  <Upload className="h-4 w-4 inline mr-2" />
                  Load Conversation
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SaveLoadModal;

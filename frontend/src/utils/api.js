/**
 * API client for Customer Support Bot
 * Handles all communication with Flask backend
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Generate or get session ID
export const getSessionId = () => {
  let sessionId = localStorage.getItem('bot_session_id');
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('bot_session_id', sessionId);
  }
  return sessionId;
};

// API Methods
export const chatAPI = {
  // Send a message to the bot
  sendMessage: async (message, issuesSummary = null, requiresFollowup = false) => {
    const response = await api.post('/api/chat', {
      session_id: getSessionId(),
      message,
      issue_summary: issuesSummary,
      requires_followup: requiresFollowup,
    });
    return response.data;
  },

  // Get memory summary
  getMemorySummary: async () => {
    const response = await api.post('/api/memory/summary', {
      session_id: getSessionId(),
    });
    return response.data;
  },

  // Clear memory
  clearMemory: async () => {
    const response = await api.post('/api/memory/clear', {
      session_id: getSessionId(),
    });
    return response.data;
  },

  // Save conversation
  saveConversation: async (filename = null) => {
    const response = await api.post('/api/conversation/save', {
      session_id: getSessionId(),
      filename,
    });
    return response.data;
  },

  // Load conversation
  loadConversation: async (filename) => {
    const response = await api.post('/api/conversation/load', {
      session_id: getSessionId(),
      filename,
    });
    return response.data;
  },

  // List saved conversations
  listConversations: async () => {
    const response = await api.get('/api/conversation/list');
    return response.data;
  },

  // Create new session
  createNewSession: async () => {
    const response = await api.post('/api/session/new');
    localStorage.setItem('bot_session_id', response.data.session_id);
    return response.data;
  },

  // Delete session
  deleteSession: async () => {
    const response = await api.post('/api/session/delete', {
      session_id: getSessionId(),
    });
    localStorage.removeItem('bot_session_id');
    return response.data;
  },

  // Health check
  healthCheck: async () => {
    const response = await api.get('/api/health');
    return response.data;
  },
};

export default api;

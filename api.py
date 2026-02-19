"""
Flask Backend API for Customer Support Bot
Provides RESTful endpoints for the React frontend
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from bot import CustomerSupportBot
import os
import json
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Store bot instances per session (in production, use Redis or similar)
bot_sessions = {}


def get_or_create_bot(session_id):
    """Get existing bot or create new one for session"""
    if session_id not in bot_sessions:
        bot_sessions[session_id] = CustomerSupportBot()
    return bot_sessions[session_id]


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'message': 'Customer Support Bot API is running'
    })


@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Send a message to the bot
    
    Request body:
    {
        "session_id": "unique-session-id",
        "message": "user message",
        "issue_summary": "optional issue summary",
        "requires_followup": false
    }
    """
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        message = data.get('message', '')
        issue_summary = data.get('issue_summary')
        requires_followup = data.get('requires_followup', False)
        
        if not message:
            return jsonify({'error': 'Message is required'}), 400
        
        # Get bot for this session
        bot = get_or_create_bot(session_id)
        
        # Get response
        response = bot.chat(
            message,
            issue_summary=issue_summary,
            requires_followup=requires_followup
        )
        
        # Get memory summary
        memory = bot.get_memory_summary()
        
        return jsonify({
            'response': response,
            'memory': memory,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/memory/summary', methods=['POST'])
def get_memory_summary():
    """
    Get memory summary for a session
    
    Request body:
    {
        "session_id": "unique-session-id"
    }
    """
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        
        bot = get_or_create_bot(session_id)
        summary = bot.get_memory_summary()
        
        return jsonify({
            'summary': summary,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/memory/clear', methods=['POST'])
def clear_memory():
    """
    Clear memory for a session
    
    Request body:
    {
        "session_id": "unique-session-id"
    }
    """
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        
        bot = get_or_create_bot(session_id)
        bot.clear_memory()
        
        return jsonify({
            'message': 'Memory cleared successfully',
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/conversation/save', methods=['POST'])
def save_conversation():
    """
    Save conversation to file
    
    Request body:
    {
        "session_id": "unique-session-id",
        "filename": "optional-filename.json"
    }
    """
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        filename = data.get('filename', f'conversation_{session_id}_{datetime.now().strftime("%Y%m%d_%H%M%S")}.json')
        
        # Ensure conversations directory exists
        os.makedirs('saved_conversations', exist_ok=True)
        filepath = os.path.join('saved_conversations', filename)
        
        bot = get_or_create_bot(session_id)
        bot.save_conversation(filepath)
        
        return jsonify({
            'message': 'Conversation saved successfully',
            'filename': filename,
            'filepath': filepath,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/conversation/load', methods=['POST'])
def load_conversation():
    """
    Load conversation from file
    
    Request body:
    {
        "session_id": "unique-session-id",
        "filename": "conversation.json"
    }
    """
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        filename = data.get('filename', 'conversation.json')
        
        filepath = os.path.join('saved_conversations', filename)
        
        if not os.path.exists(filepath):
            return jsonify({'error': 'File not found'}), 404
        
        bot = get_or_create_bot(session_id)
        bot.load_conversation(filepath)
        
        # Get memory summary after loading
        summary = bot.get_memory_summary()
        
        return jsonify({
            'message': 'Conversation loaded successfully',
            'filename': filename,
            'memory': summary,
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/conversation/list', methods=['GET'])
def list_conversations():
    """List all saved conversation files"""
    try:
        conversations_dir = 'saved_conversations'
        
        if not os.path.exists(conversations_dir):
            return jsonify({'files': []})
        
        files = [f for f in os.listdir(conversations_dir) if f.endswith('.json')]
        
        file_info = []
        for filename in files:
            filepath = os.path.join(conversations_dir, filename)
            stat = os.stat(filepath)
            file_info.append({
                'filename': filename,
                'size': stat.st_size,
                'modified': datetime.fromtimestamp(stat.st_mtime).isoformat()
            })
        
        # Sort by modified date descending
        file_info.sort(key=lambda x: x['modified'], reverse=True)
        
        return jsonify({
            'files': file_info,
            'count': len(file_info)
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/session/new', methods=['POST'])
def new_session():
    """Create a new session ID"""
    import uuid
    session_id = str(uuid.uuid4())
    
    return jsonify({
        'session_id': session_id,
        'timestamp': datetime.now().isoformat()
    })


@app.route('/api/session/delete', methods=['POST'])
def delete_session():
    """Delete a session"""
    try:
        data = request.json
        session_id = data.get('session_id')
        
        if session_id in bot_sessions:
            del bot_sessions[session_id]
        
        return jsonify({
            'message': 'Session deleted successfully',
            'timestamp': datetime.now().isoformat()
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    print("="*60)
    print("🚀 Starting Customer Support Bot API Server")
    print("="*60)
    print("\nAPI Endpoints:")
    print("  POST /api/chat              - Send message to bot")
    print("  POST /api/memory/summary    - Get memory summary")
    print("  POST /api/memory/clear      - Clear memory")
    print("  POST /api/conversation/save - Save conversation")
    print("  POST /api/conversation/load - Load conversation")
    print("  GET  /api/conversation/list - List saved conversations")
    print("  POST /api/session/new       - Create new session")
    print("  POST /api/session/delete    - Delete session")
    print("  GET  /api/health            - Health check")
    print("\n" + "="*60)
    print("📡 Server running on: http://localhost:5000")
    print("="*60 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)

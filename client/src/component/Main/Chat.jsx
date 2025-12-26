import React, { useState, useEffect } from 'react';

const Chat = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [chatPartner, setChatPartner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Simulate API call to get chat data
  const fetchChatData = async () => {
    try {
      setLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock API response
      const mockResponse = {
        currentUser: {
          id: 'user_123',
          name: 'You',
          avatar: 'Y',
          status: 'online'
        },
        chatPartner: {
          id: 'user_456',
          name: 'Alice Johnson',
          avatar: 'A',
          status: 'online',
          lastSeen: '2 minutes ago'
        },
        messages: [
          {
            id: 'msg_1',
            senderId: 'user_456',
            senderName: 'Alice Johnson',
            content: 'Hey! How are you doing today?',
            timestamp: '2024-01-15T10:30:00Z',
            isOwn: false,
            messageType: 'text',
            status: 'delivered'
          },
          {
            id: 'msg_2',
            senderId: 'user_123',
            senderName: 'You',
            content: 'I\'m doing great! Just working on some projects. How about you?',
            timestamp: '2024-01-15T10:32:00Z',
            isOwn: true,
            messageType: 'text',
            status: 'read'
          },
          {
            id: 'msg_3',
            senderId: 'user_456',
            senderName: 'Alice Johnson',
            content: 'That sounds awesome! I\'ve been learning React lately. Any tips for a beginner?',
            timestamp: '2024-01-15T10:35:00Z',
            isOwn: false,
            messageType: 'text',
            status: 'delivered'
          },
          {
            id: 'msg_4',
            senderId: 'user_123',
            senderName: 'You',
            content: 'Definitely! Start with the basics - components, props, and state. Practice building small projects first.',
            timestamp: '2024-01-15T10:37:00Z',
            isOwn: true,
            messageType: 'text',
            status: 'sent'
          }
        ]
      };

      setCurrentUser(mockResponse.currentUser);
      setChatPartner(mockResponse.chatPartner);
      setMessages(mockResponse.messages);
      setLoading(false);
    } catch (err) {
      setError('Failed to load chat data');
      setLoading(false);
    }
  };

  // Simulate sending message to backend
  const sendMessageToBackend = async (messageContent) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const newMessage = {
        id: `msg_${Date.now()}`,
        senderId: currentUser.id,
        senderName: currentUser.name,
        content: messageContent,
        timestamp: new Date().toISOString(),
        isOwn: true,
        messageType: 'text',
        status: 'sending'
      };

      // Add message with sending status
      setMessages(prev => [...prev, newMessage]);
      
      // Simulate message status updates
      setTimeout(() => {
        setMessages(prev => prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'sent' }
            : msg
        ));
      }, 1000);

      setTimeout(() => {
        setMessages(prev => prev.map(msg => 
          msg.id === newMessage.id 
            ? { ...msg, status: 'delivered' }
            : msg
        ));
      }, 2000);

    } catch (err) {
      console.error('Failed to send message:', err);
    }
  };

  useEffect(() => {
    fetchChatData();
  }, []);

  const getRandomColor = (name) => {
    const colors = [
      'bg-gradient-to-br from-blue-500 to-blue-600',
      'bg-gradient-to-br from-purple-500 to-purple-600',
      'bg-gradient-to-br from-green-500 to-green-600',
      'bg-gradient-to-br from-pink-500 to-pink-600',
      'bg-gradient-to-br from-indigo-500 to-indigo-600',
    ];
    return colors[name.charCodeAt(0) % colors.length];
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (message.trim()) {
      const messageContent = message.trim();
      setMessage('');
      await sendMessageToBackend(messageContent);
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'sending':
        return <span className="text-xs text-gray-400">⏳</span>;
      case 'sent':
        return <span className="text-xs text-gray-400">✓</span>;
      case 'delivered':
        return <span className="text-xs text-gray-400">✓✓</span>;
      case 'read':
        return <span className="text-xs text-blue-400">✓✓</span>;
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="main h-[100%] w-[100%] rounded-xl bg-gradient-to-b from-slate-50 to-white flex items-center justify-center shadow-2xl border border-slate-200">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main h-[100%] w-[100%] rounded-xl bg-gradient-to-b from-slate-50 to-white flex items-center justify-center shadow-2xl border border-slate-200">
        <div className="text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-2xl">⚠️</span>
          </div>
          <p className="text-red-600 font-medium">{error}</p>
          <button 
            onClick={fetchChatData}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main h-[100%] w-[100%] rounded-xl bg-gradient-to-b from-slate-50 to-white flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
      {/* Chat Header - Dynamic from Backend */}
      <div className="bg-white border-b border-slate-200 p-6 rounded-t-3xl shadow-sm">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className={`w-12 h-12 ${getRandomColor(chatPartner?.name || 'A')} text-white flex items-center justify-center rounded-2xl text-lg font-bold shadow-lg`}>
              {chatPartner?.avatar}
            </div>
            {chatPartner?.status === 'online' && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full shadow-sm"></div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-slate-800">{chatPartner?.name}</h3>
            <p className={`text-sm flex items-center gap-1 ${chatPartner?.status === 'online' ? 'text-green-600' : 'text-slate-500'}`}>
              {chatPartner?.status === 'online' ? (
                <>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Online
                </>
              ) : (
                <>Last seen {chatPartner?.lastSeen}</>
              )}
            </p>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105">
              <span className="text-slate-600">📞</span>
            </button>
            <button className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105">
              <span className="text-slate-600">🎥</span>
            </button>
            <button className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105">
              <span className="text-slate-600">ℹ️</span>
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area - Dynamic from Backend */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50/50 to-white/50">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.isOwn ? 'flex-row-reverse' : 'flex-row'} animate-fadeIn`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 ${msg.isOwn ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' : getRandomColor(msg.senderName)} text-white flex items-center justify-center rounded-2xl text-sm font-bold shadow-md flex-shrink-0`}>
              {msg.isOwn ? currentUser?.avatar : chatPartner?.avatar}
            </div>
            
            {/* Message Bubble */}
            <div className={`max-w-[70%] ${msg.isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
              <div
                className={`px-4 py-3 rounded-3xl shadow-sm backdrop-blur-sm transition-all duration-200 hover:shadow-md ${
                  msg.isOwn
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-br-lg'
                    : 'bg-white/90 text-slate-800 border border-slate-200 rounded-bl-lg'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
              <div className={`flex items-center gap-1 mt-1 px-2 ${msg.isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
                <span className="text-xs text-slate-500">{formatTime(msg.timestamp)}</span>
                {msg.isOwn && getStatusIcon(msg.status)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-slate-200 p-4 rounded-b-3xl">
        <div className="flex gap-3 items-end">
          <button
            type="button"
            className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 flex-shrink-0"
          >
            <span className="text-slate-600">📎</span>
          </button>
          
          <div className="flex-1 relative">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Message ${chatPartner?.name}...`}
              rows={1}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm resize-none"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
            />
          </div>

          <button
            type="button"
            className="w-10 h-10 bg-slate-100 hover:bg-slate-200 rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 flex-shrink-0"
          >
            <span className="text-slate-600">😊</span>
          </button>
          
          <button
            onClick={handleSendMessage}
            className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-2xl flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-lg shadow-blue-500/25 flex-shrink-0"
          >
            <span className="text-xl">🚀</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
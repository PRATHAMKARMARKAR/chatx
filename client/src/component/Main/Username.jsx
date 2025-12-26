import React from 'react';

const users = [
  { name: 'Alice', lastMessage: 'Hey! How are you doing today?', time: '10:30 AM', online: true, unread: 2 },
  { name: 'Eve', lastMessage: 'Got it. Thanks for the update!', time: '2:45 PM', online: false, unread: 3 },
  { name: 'Frank', lastMessage: 'See you later!', time: 'Monday', online: false, unread: 0 },
  { name: 'Grace', lastMessage: 'Perfect timing 👍', time: '4:20 PM', online: true, unread: 0 },
];

const Username = () => {
  const getRandomColor = (name) => {
    const colors = [
      'bg-gradient-to-br from-blue-500 to-blue-600',
      'bg-gradient-to-br from-purple-500 to-purple-600',
      'bg-gradient-to-br from-green-500 to-green-600',
      'bg-gradient-to-br from-pink-500 to-pink-600',
      'bg-gradient-to-br from-indigo-500 to-indigo-600',
      'bg-gradient-to-br from-red-500 to-red-600',
      'bg-gradient-to-br from-yellow-500 to-yellow-600',
    ];
    return colors[name.charCodeAt(0) % colors.length];
  };

  return (
    <div className="main md:w-[20%] w-full h-full bg-gradient-to-b from-slate-50 to-white rounded-xl flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-200 bg-white rounded-t-3xl">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Messages</h2>
        <p className="text-sm text-slate-500">Stay connected with everyone</p>
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white border-b border-slate-100">
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto p-2">
        {users.map((user, index) => (
          <div 
            key={index} 
            className="group flex items-center gap-4 p-4 mx-2 mb-2 rounded-3xl hover:bg-white hover:shadow-xl cursor-pointer transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          >
            {/* Avatar with online indicator */}
            <div className="relative">
              <div className={`w-12 h-12 ${getRandomColor(user.name)} text-white flex items-center justify-center rounded-3xl text-lg font-bold shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                {user.name.charAt(0)}
              </div>
              {user.online && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full shadow-sm"></div>
              )}
            </div>

            {/* Name and message content */}
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-slate-800 group-hover:text-slate-900 transition-colors">
                  {user.name}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  {user.time}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600 truncate pr-2 group-hover:text-slate-700 transition-colors">
                  {user.lastMessage}
                </span>
                {user.unread > 0 && (
                  <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-md">
                    {user.unread > 9 ? '9+' : user.unread}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer with status */}
      <div className="p-4 border-t border-slate-200 bg-white rounded-b-3xl">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white flex items-center justify-center rounded-2xl text-sm font-bold">
            You
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-slate-800">Your Status</div>
            <div className="flex items-center gap-1 text-xs text-emerald-600">
              <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
              Online
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Username;
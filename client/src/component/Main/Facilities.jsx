import React, { useState } from 'react';

const FacilityItem = ({ icon, label, active, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`group relative flex items-center justify-center w-14 h-14 my-3 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-110 active:scale-95
        ${active 
          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-xl shadow-blue-500/25' 
          : 'bg-white/80 text-gray-700 hover:bg-white hover:shadow-lg hover:shadow-gray-200/50 backdrop-blur-sm'
        } border border-white/20`}
    >
      <span className={`text-2xl transition-all duration-300 ${active ? 'animate-pulse' : 'group-hover:animate-bounce'}`}>
        {icon}
      </span>
      
      {/* Enhanced Tooltip */}
      <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
        <div className="bg-gray-900 text-white text-sm px-3 py-2 rounded-xl shadow-2xl relative">
          {label}
          <div className="absolute right-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
        </div>
      </div>

      {/* Active indicator */}
      {active && (
        <div className="absolute -left-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-400 to-purple-500 rounded-full"></div>
      )}
    </div>
  );
};

const Facilities = () => {
  const [activeItem, setActiveItem] = useState('Chats');
  
  const facilities = [
    { icon: "👥", label: "Friends" },
    { icon: "💬", label: "Chats" },
    { icon: "👨‍👩‍👧‍👦", label: "Groups" },
    { icon: "🎙️", label: "Voice" },
    { icon: "⚙️", label: "Settings" }
  ];

  return (
    <div className="main md:h-full h-[100%] md:w-[5%]  p-2 w-[70px] bg-gradient-to-b from-slate-50/95 to-white/95 backdrop-blur-xl rounded-xl flex flex-col items-center py-8 px-3 shadow-2xl border border-white/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-purple-50/30 rounded-xl"></div>
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white/40 to-transparent rounded-t-xl"></div>
      
      {/* Logo/Brand area */}
      <div className="relative mb-8 ">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
          <span className="text-white text-xl font-bold">C</span>
        </div>
      </div>

      {/* Facility Items */}
      <div className="relative flex  flex-col items-center space-y-1">
        {facilities.map((facility, index) => (
          <FacilityItem
            key={index}
            icon={facility.icon}
            label={facility.label}
            active={activeItem === facility.label}
            onClick={() => setActiveItem(facility.label)}
          />
        ))}
      </div>

      {/* Bottom decoration */}
      <div className="relative mt-auto">
        <div className="w-8 h-1 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-50"></div>
      </div>
    </div>
  );
};

export default Facilities;
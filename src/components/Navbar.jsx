import React from 'react';

export default function Navbar({ activeTab, setActiveTab }) {
  const menus = [
    { name: 'Home', icon: '🏠' },
    { name: 'Tasks', icon: '🎯' },
    { name: 'Journal', icon: '✍️' },
    { name: 'Progress', icon: '⚡' },
    { name: 'About', icon: '👤' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      {/* Container Navbar dengan efek Glassmorphism */}
      <div className="flex items-center gap-1 bg-black/40 backdrop-blur-xl border border-white/10 p-2 rounded-3xl shadow-2xl shadow-purple-500/10">
        
        {menus.map((menu) => (
          <button
            key={menu.name}
            onClick={() => setActiveTab(menu.name)}
            className={`relative px-6 py-2.5 rounded-2xl text-xs font-bold tracking-wider transition-all duration-300 flex items-center gap-2
              ${activeTab === menu.name 
                ? 'text-white' 
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
              }`}
          >
            {/* Indikator Latar Belakang yang Aktif */}
            {activeTab === menu.name && (
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-fuchsia-600 rounded-2xl -z-10 shadow-lg shadow-purple-500/40 animate-in fade-in zoom-in duration-300"></div>
            )}
            
            <span className="text-sm">{menu.icon}</span>
            <span className={activeTab === menu.name ? 'block' : 'hidden md:block'}>
              {menu.name}
            </span>
          </button>
        ))}

      </div>
    </nav>
  );
}
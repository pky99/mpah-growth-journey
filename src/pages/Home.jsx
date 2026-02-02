import React, { useState, useEffect } from 'react';

export default function Home() {
  const [stats, setStats] = useState({ tasks: 0, journals: 0 });
  const [greeting, setGreeting] = useState('');
  const [quote, setQuote] = useState('');

  useEffect(() => {
    // 1. Logika Salam Otomatis berdasarkan Jam
    const hour = new Date().getHours();
    if (hour < 11) setGreeting('Good Morning');
    else if (hour < 15) setGreeting('Good Afternoon');
    else if (hour < 19) setGreeting('Good Evening');
    else setGreeting('Good Night');

    // 2. Kumpulan Quotes Random
    const quotes = [
      "Disiplin adalah jembatan antara target dan pencapaian.",
      "Talk is cheap. Show me the code.",
      "Jangan berhenti saat lelah, berhentilah saat selesai.",
      "Koding hari ini adalah investasi masa depan, Mpah.",
      "Satu baris kode per hari, menjaga kegagalan menjauh.",
      "Fokus pada proses, hasil akan mengikuti.",
      "Bikin eror itu biasa, yang luar biasa itu benerinnya.",
      "Mpah, semangat! Project besar menantimu."
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);

    // 3. Ambil data Statistik dari LocalStorage
    const savedTasks = JSON.parse(localStorage.getItem('mpah_tasks') || '[]');
    const savedJournals = JSON.parse(localStorage.getItem('mpah_journal') || '[]');
    const pendingTasks = savedTasks.filter(t => !t.completed).length;

    setStats({
      tasks: pendingTasks,
      journals: savedJournals.length
    });
  }, []);

  return (
    <div className="fade-in pt-6 pb-20">
      {/* Indicator Online */}
      <div className="flex items-center gap-2 mb-4 px-2">
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-[0.3em]">
          System Online — {greeting}, Mpah
        </span>
      </div>

      {/* Hero Section */}
      <div className="relative overflow-hidden p-10 bg-gradient-to-br from-purple-900/30 via-[#020617] to-transparent border border-white/5 rounded-[3rem] mb-10 group">
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-600/10 blur-[100px] group-hover:bg-purple-600/20 transition-all duration-700"></div>
        
        <h2 className="text-6xl font-black mb-6 leading-none tracking-tighter">
          Keep <br/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-500 to-purple-600">
            Grinding .
          </span>
        </h2>
        
        {/* Quote Box Otomatis */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl inline-block min-h-[50px]">
          <p className="text-xs text-gray-300 italic font-medium leading-relaxed">
            "{quote}"
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-purple-500/40 transition-all group shadow-xl">
          <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-3 group-hover:text-purple-400">Mission</p>
          <div className="flex items-baseline gap-2">
            <p className="text-5xl font-black tracking-tighter">{stats.tasks}</p>
            <span className="text-xs font-bold text-gray-600 uppercase">Left</span>
          </div>
        </div>

        <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-fuchsia-500/40 transition-all group shadow-xl">
          <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-3 group-hover:text-fuchsia-400">Archive</p>
          <div className="flex items-baseline gap-2">
            <p className="text-5xl font-black tracking-tighter">{stats.journals}</p>
            <span className="text-xs font-bold text-gray-600 uppercase">Logs</span>
          </div>
        </div>
      </div>

      {/* Shortcut Button */}
      <button 
        onClick={() => window.location.reload()} 
        className="w-full mt-10 p-4 bg-white/5 border border-dashed border-white/10 rounded-2xl text-[10px] font-bold text-gray-500 hover:text-white hover:border-white/20 transition-all tracking-[0.5em] active:scale-95"
      >
        REFRESH QUOTE & SYNC
      </button>
    </div>
  );
}
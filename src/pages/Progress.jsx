import React, { useState, useEffect } from 'react';

export default function Progress() {
  const [percent, setPercent] = useState(0);
  const [data, setData] = useState({ total: 0, done: 0 });

  useEffect(() => {
    // Ambil data task terbaru
    const savedTasks = JSON.parse(localStorage.getItem('mpah_tasks') || '[]');
    
    const total = savedTasks.length;
    const done = savedTasks.filter(t => t.completed).length;
    
    // Hitung persentase (kalo total 0, ya 0%)
    const calculate = total > 0 ? Math.round((done / total) * 100) : 0;
    
    setData({ total, done });
    
    // Efek animasi biar bar-nya jalan pelan-pelan pas dibuka
    setTimeout(() => setPercent(calculate), 200);
  }, []);

  return (
    <div className="fade-in pt-10">
      <h2 className="text-2xl font-black mb-10 italic text-purple-500 uppercase tracking-widest text-center">Development Level</h2>

      {/* Circle Progress / Card */}
      <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-fuchsia-500 transition-all duration-1000 ease-out"
            style={{ width: `${percent}%` }}
          ></div>
        </div>

        <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em] mb-4 font-bold">Current Completion</p>
        <h3 className="text-7xl font-black mb-2 tracking-tighter transition-all">
          {percent}<span className="text-2xl text-purple-500">%</span>
        </h3>
        <p className="text-sm text-gray-400 italic">
          {data.done} of {data.total} missions accomplished
        </p>
      </div>

      {/* Milestones (Variasi aja biar rame) */}
      <div className="mt-12 space-y-6">
        <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-widest px-2">System Status</h4>
        
        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
          <span className="text-xs text-gray-300">Productivity Level</span>
          <span className="text-xs font-mono text-purple-400">
            {percent > 80 ? 'GOD MODE' : percent > 50 ? 'STREAK' : 'GRINDING'}
          </span>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
          <span className="text-xs text-gray-300">Data Integrity</span>
          <span className="text-xs font-mono text-green-400">OPTIMIZED</span>
        </div>
      </div>
      
      <p className="mt-10 text-[10px] text-gray-700 text-center leading-relaxed">
        Persentase dihitung berdasarkan jumlah misi <br/> yang kamu selesaikan di tab Tasks.
      </p>
    </div>
  );
}
import React, { useState, useEffect } from 'react';

export default function Journal() {
  const [note, setNote] = useState('');
  
  // 1. Ambil data Journal dari memori
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('mpah_journal');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Simpan setiap ada perubahan pada logs
  useEffect(() => {
    localStorage.setItem('mpah_journal', JSON.stringify(logs));
  }, [logs]);

  const saveNote = () => {
    if (!note.trim()) return;
    const newLog = {
      id: Date.now(),
      date: new Date().toLocaleDateString('id-ID', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      content: note
    };
    setLogs([newLog, ...logs]);
    setNote('');
  };

  const deleteLog = (id) => {
    if(window.confirm("Hapus catatan ini, Mpah?")) {
      setLogs(logs.filter(log => log.id !== id));
    }
  };

  return (
    <div className="fade-in pt-10 px-4">
      <h2 className="text-2xl font-black mb-6 italic text-purple-500 uppercase tracking-widest text-center">Dev Logs</h2>
      
      {/* Box Input Curhatan */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-10 shadow-xl">
        <textarea 
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Apa progresmu hari ini, Mpah?"
          className="w-full bg-transparent border-none focus:outline-none text-sm min-h-[120px] resize-none text-gray-200"
        />
        <div className="flex justify-end mt-4 border-t border-white/5 pt-4">
          <button 
            onClick={saveNote}
            className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all active:scale-95"
          >
            SAVE LOG →
          </button>
        </div>
      </div>

      {/* Daftar Catatan */}
      <div className="space-y-8">
        {logs.length === 0 && (
          <p className="text-center text-gray-600 italic">Belum ada catatan hari ini.</p>
        )}
        {logs.map(log => (
          <div key={log.id} className="group relative border-l-2 border-purple-500/30 pl-6 py-2 transition-all hover:border-purple-500">
            <button 
              onClick={() => deleteLog(log.id)}
              className="absolute -right-2 top-2 opacity-0 group-hover:opacity-100 text-[10px] text-red-500 p-2"
            >
              HAPUS
            </button>
            <p className="text-[10px] font-mono text-purple-400 mb-2 uppercase tracking-tighter">{log.date}</p>
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{log.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
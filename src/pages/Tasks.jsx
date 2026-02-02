import React, { useState, useEffect } from 'react';
import TaskItem from '../components/TaskItem';

export default function Tasks() {
  // 1. Ambil data dari LocalStorage saat pertama kali buka
  const [taskList, setTaskList] = useState(() => {
    const saved = localStorage.getItem('mpah_tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Mulai project Mpah Daily', completed: true }
    ];
  });
  
  const [input, setInput] = useState('');

  // 2. Simpan ke LocalStorage SETIAP KALI taskList berubah
  useEffect(() => {
    localStorage.setItem('mpah_tasks', JSON.stringify(taskList));
  }, [taskList]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTaskList([{ id: Date.now(), text: input, completed: false }, ...taskList]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTaskList(taskList.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTaskList(taskList.filter(t => t.id !== id));
  };

  return (
    <div className="fade-in pt-10">
      <h2 className="text-2xl font-black mb-6 italic text-purple-500 uppercase tracking-widest">Daily Missions</h2>
      
      <form onSubmit={addTask} className="flex gap-2 mb-8">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What's your mission?" 
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-purple-500/50 transition-all focus:ring-1 focus:ring-purple-500/20"
        />
        <button className="bg-purple-600 hover:bg-purple-500 px-6 rounded-2xl font-bold text-xs shadow-lg shadow-purple-500/20 active:scale-95 transition-all">
          ADD
        </button>
      </form>

      <div className="space-y-3">
        {taskList.length === 0 && (
          <p className="text-center text-gray-600 italic py-10">Gak ada tugas? Santai dulu, Mpah.</p>
        )}
        {taskList.map(item => (
          <div key={item.id} className="relative group">
            <TaskItem task={item} onToggle={toggleTask} />
            {/* Tombol Hapus Kecil di pojok kalau mau */}
            <button 
              onClick={() => deleteTask(item.id)}
              className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 text-xs text-red-500 transition-all"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default function TaskItem({ task, onToggle }) {
  return (
    <div 
      onClick={() => onToggle(task.id)}
      className={`group p-4 rounded-2xl border cursor-pointer transition-all duration-300 flex items-center gap-4 
        ${task.completed 
          ? 'bg-purple-900/10 border-purple-500/20 opacity-50' 
          : 'bg-white/5 border-white/10 hover:border-purple-500/40 hover:bg-white/10'
        }`}
    >
      {/* Checkbox Bulat */}
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
        ${task.completed 
          ? 'bg-purple-500 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
          : 'border-gray-600 group-hover:border-purple-400'
        }`}
      >
        {task.completed && (
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </div>

      {/* Teks Tugas */}
      <span className={`text-sm font-medium transition-all duration-300 
        ${task.completed ? 'line-through text-gray-500' : 'text-gray-200'}`}
      >
        {task.text}
      </span>
    </div>
  );
}
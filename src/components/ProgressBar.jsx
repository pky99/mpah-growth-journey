export default function ProgressBar({ label, percent, color }) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-bold text-gray-300">{label}</span>
        <span className="text-sm text-purple-400 font-mono">{percent}%</span>
      </div>
      <div className="w-full bg-white/5 rounded-full h-2 border border-white/5">
        <div className={`h-full rounded-full ${color} transition-all duration-1000`} style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}
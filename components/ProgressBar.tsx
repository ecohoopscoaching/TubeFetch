
import React from 'react';

interface ProgressBarProps {
  progress: number;
  status: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ progress, status }) => {
  return (
    <div className="space-y-3 mt-4">
      <div className="flex justify-between items-center text-sm">
        <span className="text-slate-400 font-medium">{status}</span>
        <span className="text-indigo-400 font-bold">{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 ease-out shadow-[0_0_15px_rgba(99,102,241,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

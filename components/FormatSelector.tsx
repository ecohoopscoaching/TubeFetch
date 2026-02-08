
import React from 'react';
import { DownloadFormat } from '../types';
import { Video, Music, ChevronDown } from 'lucide-react';

interface FormatSelectorProps {
  value: DownloadFormat;
  onChange: (format: DownloadFormat) => void;
  disabled?: boolean;
}

export const FormatSelector: React.FC<FormatSelectorProps> = ({ value, onChange, disabled }) => {
  return (
    <div className="relative inline-block w-full">
      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
        Select Quality & Format
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value as DownloadFormat)}
          disabled={disabled}
          className="block w-full pl-12 pr-10 py-3 bg-white/5 border border-white/10 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 text-slate-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-white/10"
        >
          <optgroup label="Video (MP4)" className="bg-slate-900 text-slate-200">
            <option value="mp4-2160p">4K Ultra HD (2160p)</option>
            <option value="mp4-1440p">2K Quad HD (1440p)</option>
            <option value="mp4-1080p">Full HD (1080p)</option>
            <option value="mp4-720p">HD (720p)</option>
            <option value="mp4-480p">Standard (480p)</option>
            <option value="mp4-360p">Low (360p)</option>
          </optgroup>
          <optgroup label="Audio (MP3)" className="bg-slate-900 text-slate-200">
            <option value="mp3-320kbps">High Fidelity (320kbps)</option>
            <option value="mp3-128kbps">Standard (128kbps)</option>
          </optgroup>
        </select>
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-400 pointer-events-none">
          {value.startsWith('mp4') ? <Video size={20} /> : <Music size={20} />}
        </div>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none">
          <ChevronDown size={20} />
        </div>
      </div>
    </div>
  );
};

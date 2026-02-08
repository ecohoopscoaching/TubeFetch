
import React from 'react';
import { VideoMetadata, DownloadFormat, DownloadState } from '../types';
import { GlassCard } from './GlassCard';
import { FormatSelector } from './FormatSelector';
import { ProgressBar } from './ProgressBar';
import { Download, Share2, Info } from 'lucide-react';

interface VideoCardProps {
  metadata: VideoMetadata;
  downloadState: DownloadState;
  onDownload: (format: DownloadFormat) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ metadata, downloadState, onDownload }) => {
  const [selectedFormat, setSelectedFormat] = React.useState<DownloadFormat>('mp4-1080p');

  return (
    <GlassCard className="max-w-3xl mx-auto mt-8 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Thumbnail Section */}
        <div className="relative flex-shrink-0 w-full md:w-72">
          <img 
            src={metadata.thumbnail} 
            alt={metadata.title}
            className="w-full h-48 md:h-full object-cover rounded-2xl shadow-lg border border-white/10"
          />
          <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white backdrop-blur-sm">
            {metadata.duration}
          </div>
        </div>

        {/* Info & Actions Section */}
        <div className="flex-grow flex flex-col">
          <div className="flex-grow">
            <h2 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2 line-clamp-2">
              {metadata.title}
            </h2>
            <div className="flex items-center gap-2 text-slate-400 text-sm mb-6">
              <span className="font-semibold text-indigo-400">{metadata.author}</span>
              <span>•</span>
              <span>{metadata.views.toLocaleString()} views</span>
            </div>

            {!downloadState.isDownloading ? (
              <div className="space-y-6">
                <FormatSelector 
                  value={selectedFormat} 
                  onChange={setSelectedFormat}
                />
                
                <div className="flex gap-3">
                  <button
                    onClick={() => onDownload(selectedFormat)}
                    className="flex-grow flex items-center justify-center gap-2 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-indigo-50 transition-all active:scale-[0.98] shadow-xl"
                  >
                    <Download size={22} />
                    Download Now
                  </button>
                  <button className="p-4 bg-white/5 border border-white/10 text-slate-300 rounded-2xl hover:bg-white/10 transition-colors">
                    <Share2 size={22} />
                  </button>
                </div>
              </div>
            ) : (
              <ProgressBar 
                progress={downloadState.progress} 
                status={downloadState.status} 
              />
            )}
          </div>
          
          <div className="mt-6 flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            <Info size={14} />
            High-speed processing active
          </div>
        </div>
      </div>

      {downloadState.error && (
        <div className="mt-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-3">
          <span className="font-bold">Error:</span> {downloadState.error}
        </div>
      )}
    </GlassCard>
  );
};

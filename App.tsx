
import React, { useState, useCallback } from 'react';
import { SearchBar } from './components/SearchBar';
import { VideoCard } from './components/VideoCard';
import { VideoMetadata, DownloadFormat, DownloadState } from './types';
import { Github, Zap, ShieldCheck, CloudDownload } from 'lucide-react';

const App: React.FC = () => {
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [isLoadingMetadata, setIsLoadingMetadata] = useState(false);
  const [downloadState, setDownloadState] = useState<DownloadState>({
    isDownloading: false,
    progress: 0,
    status: '',
    error: null
  });

  const handleSearch = useCallback(async (url: string) => {
    setIsLoadingMetadata(true);
    setMetadata(null);
    setDownloadState({ isDownloading: false, progress: 0, status: '', error: null });

    try {
      // Simulation of Backend API Call to /api/info
      // In a real environment: const response = await fetch('/api/info', { method: 'POST', body: JSON.stringify({ url }) });
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockData: VideoMetadata = {
        id: 'dQw4w9WgXcQ',
        title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)',
        thumbnail: 'https://picsum.photos/seed/yt/800/450',
        duration: '3:32',
        author: 'Rick Astley',
        views: 1200000000,
        url: url
      };
      
      setMetadata(mockData);
    } catch (err) {
      setDownloadState(prev => ({ ...prev, error: 'Failed to fetch video metadata. Check the URL.' }));
    } finally {
      setIsLoadingMetadata(false);
    }
  }, []);

  const handleDownload = useCallback(async (format: DownloadFormat) => {
    setDownloadState({
      isDownloading: true,
      progress: 0,
      status: 'Initializing stream...',
      error: null
    });

    // Simulated download progress loop
    // In a real environment, you would use a WebSocket or SSE to track backend progress
    const steps = [
      { p: 10, s: 'Bypassing restriction protocols...' },
      { p: 25, s: 'Fetching video stream data...' },
      { p: 45, s: 'Merging audio and video buffers...' },
      { p: 70, s: 'Converting to final format...' },
      { p: 90, s: 'Finalizing file packaging...' },
      { p: 100, s: 'Complete! Sending to browser...' }
    ];

    for (const step of steps) {
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1000));
      setDownloadState(prev => ({
        ...prev,
        progress: step.p,
        status: step.s
      }));
    }

    // Trigger mock download
    setTimeout(() => {
      setDownloadState(prev => ({ ...prev, isDownloading: false }));
      alert(`Download started for: ${metadata?.title} in ${format}`);
    }, 1000);
  }, [metadata]);

  return (
    <div className="min-h-screen px-4 py-12 md:py-24 max-w-7xl mx-auto flex flex-col">
      {/* Header */}
      <header className="text-center mb-16 space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-widest mb-4">
          < Zap size={14} className="fill-current" />
          Ultra Fast Engine
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight">
          Tube<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Fetch</span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-medium">
          The ultimate pro-grade video extraction suite. <br className="hidden md:block"/>
          Fast, reliable, and privacy-focused.
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <SearchBar onSearch={handleSearch} isLoading={isLoadingMetadata} />
        
        {metadata ? (
          <VideoCard 
            metadata={metadata} 
            downloadState={downloadState} 
            onDownload={handleDownload} 
          />
        ) : !isLoadingMetadata && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <FeatureItem 
              icon={<ShieldCheck className="text-indigo-400" size={32} />}
              title="Secure Processing"
              desc="Encrypted temporary storage and zero logging of your downloads."
            />
            <FeatureItem 
              icon={<CloudDownload className="text-purple-400" size={32} />}
              title="HD Resolution"
              desc="Extract videos up to 4K resolution with high-fidelity audio tracks."
            />
            <FeatureItem 
              icon={<Github className="text-pink-400" size={32} />}
              title="Open Core"
              desc="Powered by the world's most robust open-source extraction engine."
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
        <p>&copy; 2024 TubeFetch Pro. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-indigo-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-indigo-400 transition-colors">API Docs</a>
        </div>
      </footer>
    </div>
  );
};

const FeatureItem: React.FC<{ icon: React.ReactNode, title: string, desc: string }> = ({ icon, title, desc }) => (
  <div className="p-8 glass-morphism rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-300 group">
    <div className="flex justify-center mb-6 transform group-hover:scale-110 transition-transform">{icon}</div>
    <h3 className="text-white font-bold text-xl mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm">
      {desc}
    </p>
  </div>
);

export default App;

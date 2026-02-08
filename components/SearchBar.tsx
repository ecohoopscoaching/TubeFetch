
import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (url: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onSearch(url.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto">
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          {isLoading ? (
            <Loader2 className="h-6 w-6 text-indigo-400 animate-spin" />
          ) : (
            <Search className="h-6 w-6 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          )}
        </div>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste YouTube video link here..."
          className="block w-full pl-16 pr-24 py-5 bg-white/5 border border-white/10 rounded-2xl text-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/10 transition-all backdrop-blur-md shadow-inner"
        />
        <button
          type="submit"
          disabled={isLoading || !url}
          className="absolute right-3 top-2 bottom-2 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all shadow-lg active:scale-95"
        >
          {isLoading ? 'Fetching...' : 'Fetch'}
        </button>
      </div>
    </form>
  );
};

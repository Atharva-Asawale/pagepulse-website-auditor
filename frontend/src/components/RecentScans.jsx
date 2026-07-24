import React from 'react';
import { History, ExternalLink } from 'lucide-react';

export default function RecentScans({ scans, onSelectScan, isLoading }) {
  if (!scans || scans.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto mt-4 pt-2">
      <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2">
        <History className="w-3.5 h-3.5 text-blue-400" />
        <span className="font-medium">Recent Scans (Last 3)</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {scans.map((url, idx) => (
          <button
            key={idx}
            onClick={() => onSelectScan(url)}
            disabled={isLoading}
            className="flex items-center space-x-1.5 px-3 py-1.5 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 rounded-xl text-xs text-slate-300 hover:text-white transition-all disabled:opacity-50 group truncate max-w-xs"
          >
            <span className="truncate">{url}</span>
            <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-blue-400 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}

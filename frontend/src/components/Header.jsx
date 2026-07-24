import React from 'react';
import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="p-2.5 bg-gradient-to-br from-blue-500/20 via-blue-600/10 to-indigo-500/20 border border-blue-500/30 rounded-2xl text-blue-400 group-hover:scale-105 group-hover:border-blue-400/50 transition-all duration-300 shadow-lg shadow-blue-500/10">
            <Activity className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              Page<span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">Pulse</span>
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Website Audit & SEO Snapshot
            </p>
          </div>
        </div>



      </div>
    </header>
  );
}

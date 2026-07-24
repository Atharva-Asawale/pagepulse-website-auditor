import React from 'react';

export default function LoadingSkeleton() {
  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-pulse">
      {/* Header bar skeleton */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 h-24 flex items-center justify-between">
        <div className="flex items-center space-x-4 w-1/2">
          <div className="w-10 h-10 bg-slate-800 rounded-xl shrink-0" />
          <div className="space-y-2 w-full">
            <div className="h-4 bg-slate-800 rounded w-3/4" />
            <div className="h-3 bg-slate-800/60 rounded w-1/2" />
          </div>
        </div>
        <div className="hidden md:flex space-x-3 w-1/3 justify-end">
          <div className="w-24 h-9 bg-slate-800 rounded-xl" />
          <div className="w-24 h-9 bg-slate-800 rounded-xl" />
        </div>
      </div>

      {/* Score & Recommendations skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 h-64 flex flex-col items-center justify-center space-y-4">
          <div className="w-32 h-32 rounded-full border-8 border-slate-800 flex items-center justify-center">
            <div className="h-6 bg-slate-800 rounded w-12" />
          </div>
          <div className="h-4 bg-slate-800 rounded w-24" />
        </div>
        <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-3xl p-6 h-64 space-y-4">
          <div className="h-5 bg-slate-800 rounded w-48" />
          <div className="space-y-3 pt-2">
            <div className="h-12 bg-slate-800/60 rounded-2xl" />
            <div className="h-12 bg-slate-800/60 rounded-2xl" />
            <div className="h-12 bg-slate-800/60 rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Grid metrics skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 h-32 flex flex-col justify-between">
            <div className="h-3 bg-slate-800 rounded w-1/3" />
            <div className="h-6 bg-slate-800 rounded w-1/2" />
            <div className="h-3 bg-slate-800/50 rounded w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}

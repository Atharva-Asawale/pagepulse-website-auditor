import React from 'react';
import { Search, Zap, ShieldCheck, BarChart2 } from 'lucide-react';

export default function EmptyState({ onSampleAudit }) {
  return (
    <div className="w-full max-w-4xl mx-auto my-12 text-center py-12 px-6 bg-slate-900/40 border border-slate-800/80 rounded-3xl backdrop-blur-sm">
      <div className="w-16 h-16 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <Search className="w-8 h-8" />
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
        Ready to Audit Any Website URL
      </h2>
      <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
        Enter a complete website URL above to generate an instant SaaS performance, SEO structure, word count, and accessibility diagnostic report.
      </p>

      {/* Feature Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
        <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl text-left">
          <Zap className="w-5 h-5 text-amber-400 mb-2" />
          <h3 className="text-xs font-bold text-slate-200">Response Speed</h3>
          <p className="text-[11px] text-slate-400 mt-1">Measures HTTP latency & connection status</p>
        </div>

        <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl text-left">
          <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
          <h3 className="text-xs font-bold text-slate-200">SEO Structure</h3>
          <p className="text-[11px] text-slate-400 mt-1">Checks Title, Meta, H1 count & ALT coverage</p>
        </div>

        <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl text-left">
          <BarChart2 className="w-5 h-5 text-blue-400 mb-2" />
          <h3 className="text-xs font-bold text-slate-200">Content Metrics</h3>
          <p className="text-[11px] text-slate-400 mt-1">Extracts exact word & character counts</p>
        </div>
      </div>

      {/* Sample Quick Audits */}
      <div className="mt-8 pt-6 border-t border-slate-800/80">
        <p className="text-xs font-semibold text-slate-400 mb-3">Try auditing a sample URL:</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {['https://example.com', 'https://wikipedia.org', 'https://github.com'].map((sampleUrl) => (
            <button
              key={sampleUrl}
              onClick={() => onSampleAudit(sampleUrl)}
              className="px-3.5 py-1.5 bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white rounded-xl transition-all"
            >
              {sampleUrl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

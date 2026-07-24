import React, { useState } from 'react';
import { Search, Globe, X, ArrowRight } from 'lucide-react';

export default function SearchBar({ onAudit, isLoading }) {
  const [inputUrl, setInputUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputUrl.trim() || isLoading) return;
    onAudit(inputUrl.trim());
  };

  const handleClear = () => {
    setInputUrl('');
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500 rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>

        <div className="relative flex items-center bg-slate-950/90 border border-slate-700/60 rounded-2xl p-2 shadow-2xl backdrop-blur-xl transition-all duration-300 group-hover:border-blue-500/50">
          <div className="pl-4 text-slate-400 flex items-center pointer-events-none">
            <Globe className="w-5 h-5 text-blue-400" />
          </div>

          <input
            type="text"
            id="url-input"
            name="url"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://example.com"
            disabled={isLoading}
            aria-label="Website URL to audit"
            className="w-full h-14 pl-3 pr-10 bg-transparent text-slate-100 placeholder-slate-500 text-base font-medium focus:outline-none disabled:opacity-60"
          />

          {inputUrl && !isLoading && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear input"
              className="pr-3 text-slate-500 hover:text-slate-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <button
            type="submit"
            disabled={!inputUrl.trim() || isLoading}
            className="h-12 px-7 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-blue-500/25 flex items-center justify-center space-x-2 shrink-0 disabled:cursor-not-allowed transform active:scale-95"
          >
            {isLoading ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Analyzing...</span>
              </span>
            ) : (
              <span className="flex items-center space-x-2">
                <span>Analyze</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

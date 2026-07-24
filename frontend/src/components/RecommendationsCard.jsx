import React from 'react';
import { AlertCircle, CheckCircle2, Lightbulb } from 'lucide-react';

export default function RecommendationsCard({ recommendations }) {
  const hasRecommendations = recommendations && recommendations.length > 0;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between">
      <div>
        <div className="flex items-center space-x-2.5 mb-4">
          <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">Smart SEO Recommendations</h3>
            <p className="text-xs text-slate-400">Automated optimizations based on scan metadata</p>
          </div>
        </div>

        {!hasRecommendations ? (
          <div className="flex items-center space-x-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-300 text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>Excellent work! No critical SEO issues were detected on this webpage.</span>
          </div>
        ) : (
          <ul className="space-y-3">
            {recommendations.map((rec, index) => (
              <li
                key={index}
                className="flex items-start space-x-3 p-3.5 bg-slate-800/50 border border-slate-700/50 rounded-2xl text-xs sm:text-sm text-slate-200"
              >
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{rec}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

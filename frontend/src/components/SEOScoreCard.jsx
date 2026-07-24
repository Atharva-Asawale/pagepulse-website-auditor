import React from 'react';

export default function SEOScoreCard({ seoScore, seoGrade }) {
  let gradeColor = 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
  let strokeColor = '#10B981'; // Green
  let statusText = 'Excellent';

  if (seoScore < 70) {
    gradeColor = 'text-rose-400 bg-rose-500/10 border-rose-500/30';
    strokeColor = '#EF4444'; // Red
    statusText = 'Needs Improvement';
  } else if (seoScore < 90) {
    gradeColor = 'text-amber-400 bg-amber-500/10 border-amber-500/30';
    strokeColor = '#F59E0B'; // Yellow
    statusText = 'Good';
  }

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (seoScore / 100) * circumference;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
        Overall SEO Health Score
      </h3>

      <div className="relative flex items-center justify-center my-2">
        <svg className="w-36 h-36 transform -rotate-90">
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke="currentColor"
            strokeWidth="10"
            className="text-slate-800"
            fill="transparent"
          />
          <circle
            cx="72"
            cy="72"
            r={radius}
            stroke={strokeColor}
            strokeWidth="10"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
            fill="transparent"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-4xl font-extrabold text-white tracking-tight">{seoScore}</span>
          <span className="text-xs font-medium text-slate-400">/ 100</span>
        </div>
      </div>

      <div className={`mt-4 px-4 py-1.5 rounded-full text-xs font-bold border ${gradeColor}`}>
        {seoGrade || statusText}
      </div>
    </div>
  );
}

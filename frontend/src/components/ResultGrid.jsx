import React, { useState } from 'react';
import { Copy, Download, ExternalLink, Check, FileText, Globe, Clock, Hash, Image, Type, CheckCircle, AlertCircle, FileCode, CheckCircle2 } from 'lucide-react';
import MetricCard from './MetricCard';
import SEOScoreCard from './SEOScoreCard';
import RecommendationsCard from './RecommendationsCard';

export default function ResultGrid({ data }) {
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `pagepulse_audit_${data.hostname || 'report'}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const getStatusColor = (status) => {
    if (status >= 200 && status < 300) return 'green';
    if (status >= 300 && status < 400) return 'yellow';
    return 'red';
  };

  // Capitalized Title / Hostname formatting
  const displayTitle = data.title || data.hostname || 'Website Audit';

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fadeIn">
      {/* Results Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 border border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center space-x-5 overflow-hidden z-10">
          {data.favicon ? (
            <img src={data.favicon} alt="Favicon" className="w-14 h-14 rounded-2xl bg-slate-800/80 p-2 object-contain border border-slate-700/80 shadow-md shrink-0" />
          ) : (
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 shadow-md">
              <Globe className="w-7 h-7" />
            </div>
          )}
          <div className="overflow-hidden">
            <h2 className="text-2xl font-bold text-white tracking-tight truncate">
              {displayTitle}
            </h2>
            <div className="flex items-center space-x-3 mt-1">
              <p className="text-xs text-slate-400 font-medium truncate max-w-md">{data.url}</p>
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shrink-0">
                <CheckCircle2 className="w-3 h-3" />
                <span>Scan Complete</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto z-10">
          <button
            onClick={handleCopyJson}
            className="flex-1 md:flex-initial px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/70 rounded-xl text-xs font-semibold text-slate-200 hover:text-white transition-all duration-200 flex items-center justify-center space-x-2 shadow-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="flex-1 md:flex-initial px-4 py-2.5 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/70 rounded-xl text-xs font-semibold text-slate-200 hover:text-white transition-all duration-200 flex items-center justify-center space-x-2 shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-400" />
            <span>Download Report</span>
          </button>

          <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 md:flex-initial px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl text-xs font-semibold text-white transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-blue-500/25"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Visit Website</span>
          </a>
        </div>
      </div>

      {/* SEO Score & Recommendations Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SEOScoreCard seoScore={data.seoScore} seoGrade={data.seoGrade} />
        <div className="lg:col-span-2">
          <RecommendationsCard recommendations={data.recommendations} />
        </div>
      </div>

      {/* Primary Technical Metrics Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 px-1">
          Technical Metrics & Audit Diagnostics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* HTTP Status — green/red depending on code */}
          <MetricCard
            title="HTTP Status"
            value={data.httpStatus}
            subtitle={data.httpStatus === 200 ? 'Connection OK' : 'Non-2xx Response'}
            icon={data.httpStatus === 200 ? CheckCircle : AlertCircle}
            badge={`Status ${data.httpStatus}`}
            color={getStatusColor(data.httpStatus)}
          />

          {/* Response Time — green / gold / red */}
          <MetricCard
            title="Response Time"
            value={`${data.responseTime} ms`}
            subtitle="Server latency duration"
            icon={Clock}
            badge={data.responseTime < 500 ? '⚡ Fast' : data.responseTime < 1500 ? '⏱ Moderate' : '🐢 Slow'}
            color={data.responseTime < 500 ? 'green' : data.responseTime < 1500 ? 'gold' : 'red'}
          />

          {/* Content Type — purple */}
          <MetricCard
            title="Content Type"
            value={data.contentType ? data.contentType.split(';')[0] : 'N/A'}
            subtitle="Response MIME header"
            icon={FileCode}
            badge="HTML Document"
            color="purple"
          />

          {/* Word Count — green / gold */}
          <MetricCard
            title="Word Count"
            value={data.wordCount ? data.wordCount.toLocaleString() : 0}
            subtitle="Visible page content"
            icon={FileText}
            badge={data.wordCount > 300 ? '✓ Optimal' : 'Low Content'}
            color={data.wordCount > 300 ? 'green' : 'gold'}
          />

          {/* Character Count — cyan */}
          <MetricCard
            title="Character Count"
            value={data.characterCount ? data.characterCount.toLocaleString() : 0}
            subtitle="Total text characters"
            icon={Type}
            badge="Text Length"
            color="cyan"
          />

          {/* H1 Count — green / gold */}
          <MetricCard
            title="H1 Tag Count"
            value={data.h1Count}
            subtitle="Primary semantic heading"
            icon={Hash}
            badge={data.h1Count === 1 ? '✓ Optimal' : 'Check Structure'}
            color={data.h1Count === 1 ? 'green' : 'gold'}
          />

          {/* Missing ALT — green / red */}
          <MetricCard
            title="Missing ALT Images"
            value={data.missingAltImages}
            subtitle="Images lacking ALT text"
            icon={Image}
            badge={data.missingAltImages === 0 ? '♿ 100% Coverage' : 'Fix ALT Tags'}
            color={data.missingAltImages === 0 ? 'green' : 'red'}
          />

          {/* Hostname — blue */}
          <MetricCard
            title="Hostname"
            value={data.hostname}
            subtitle="Audited domain"
            icon={Globe}
            badge="Domain"
            color="blue"
          />

          {/* Scan Timestamp — purple */}
          <MetricCard
            title="Scan Timestamp"
            value={data.scannedAt ? new Date(data.scannedAt).toLocaleTimeString() : 'Just now'}
            subtitle={data.scannedAt ? new Date(data.scannedAt).toLocaleDateString() : ''}
            icon={Clock}
            badge="Live Audit"
            color="purple"
          />
        </div>
      </div>

      {/* Page Title & Meta Description Full Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 shadow-xl backdrop-blur-xl hover:border-slate-700/80 transition-all duration-300">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Page Title Tag
          </span>
          <p className="text-base font-semibold text-white leading-snug">
            {data.title || <span className="text-rose-400 italic">Missing Title Tag</span>}
          </p>
          <p className="text-xs text-slate-500 mt-3 font-medium">
            Length: {data.title ? data.title.length : 0} characters
          </p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800/80 rounded-3xl p-6 shadow-xl backdrop-blur-xl hover:border-slate-700/80 transition-all duration-300">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Meta Description Tag
          </span>
          <p className="text-sm font-medium text-slate-200 leading-relaxed">
            {data.metaDescription || <span className="text-rose-400 italic">Missing Meta Description Tag</span>}
          </p>
          <p className="text-xs text-slate-500 mt-3 font-medium">
            Length: {data.metaDescription ? data.metaDescription.length : 0} characters
          </p>
        </div>
      </div>
    </div>
  );
}

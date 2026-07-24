import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import RecentScans from '../components/RecentScans';
import ResultGrid from '../components/ResultGrid';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ErrorAlert from '../components/ErrorAlert';
import EmptyState from '../components/EmptyState';
import { performAudit } from '../services/api';
import { getRecentScans, saveRecentScan } from '../utils/storage';

export default function Home() {
  const [auditData, setAuditData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentScans, setRecentScans] = useState([]);
  const [lastAttemptedUrl, setLastAttemptedUrl] = useState('');

  // Looping typewriter effect for PagePulse title
  const fullText = 'PagePulse';
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setRecentScans(getRecentScans());
  }, []);

  useEffect(() => {
    let timeout;
    if (!isDeleting && typedText === fullText) {
      // Pause at full text before deleting
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && typedText === '') {
      // Pause at empty before typing again
      timeout = setTimeout(() => setIsDeleting(false), 500);
    } else if (!isDeleting) {
      timeout = setTimeout(() => setTypedText(fullText.slice(0, typedText.length + 1)), 110);
    } else {
      timeout = setTimeout(() => setTypedText(fullText.slice(0, typedText.length - 1)), 60);
    }
    return () => clearTimeout(timeout);
  }, [typedText, isDeleting]);

  const handleAudit = async (targetUrl) => {
    setLoading(true);
    setError(null);
    setLastAttemptedUrl(targetUrl);
    try {
      const response = await performAudit(targetUrl);
      if (response && response.success && response.data) {
        setAuditData(response.data);
        const updatedScans = saveRecentScan(response.data.url);
        setRecentScans(updatedScans);
      } else {
        throw new Error(response.message || 'Audit request failed');
      }
    } catch (err) {
      setAuditData(null);
      setError(err.message || 'Failed to complete website audit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090E] text-slate-100 font-sans selection:bg-blue-500 selection:text-white relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-blue-600/20 via-indigo-600/10 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-80 -left-20 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute top-96 -right-20 w-[500px] h-[500px] bg-purple-500/8 rounded-full blur-[160px] pointer-events-none -z-10" />

      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 z-10">
        {/* Hero Section */}
        <section className="text-center space-y-6 pt-4 pb-2">
          {/* Looping Typewriter Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            <span className="animate-text-shimmer inline-block min-w-[2ch]">
              {typedText}
            </span>
            <span className="inline-block w-[3px] h-10 sm:h-14 bg-blue-400 ml-1 rounded-full align-middle animate-[blink_1s_step-end_infinite]" />
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-bold mt-3 text-slate-300 tracking-tight">
              Website Audit &amp; SEO Snapshot
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto font-normal leading-relaxed">
            Analyze any website's technical metadata, accessibility and on-page SEO in seconds.
          </p>

          <div className="pt-6 space-y-4">
            <SearchBar onAudit={handleAudit} isLoading={loading} />
            <RecentScans scans={recentScans} onSelectScan={handleAudit} isLoading={loading} />
          </div>
        </section>

        {/* Dynamic State Rendering */}
        {loading && <LoadingSkeleton />}
        {error && !loading && (
          <ErrorAlert message={error} onRetry={() => lastAttemptedUrl && handleAudit(lastAttemptedUrl)} />
        )}
        {!loading && !error && auditData && <ResultGrid data={auditData} />}
        {!loading && !error && !auditData && <EmptyState onSampleAudit={handleAudit} />}
      </main>

      <Footer />
    </div>
  );
}

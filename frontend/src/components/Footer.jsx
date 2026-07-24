import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-borderSubtle bg-slate-950 mt-auto py-8 text-center text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-400">
          © {new Date().getFullYear()} PagePulse Auditor. All rights reserved.
        </p>
        <p className="font-medium text-slate-300">
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors underline decoration-slate-600 underline-offset-4"
          >
            Built for Digital Heroes Training Task
          </a>
        </p>
      </div>
    </footer>
  );
}

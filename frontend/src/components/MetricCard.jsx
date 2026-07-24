import React from 'react';

// Color map: each accent defines border, icon bg, icon text, glow, badge, and card hover border
const COLOR_TOKENS = {
  green: {
    card: 'hover:border-emerald-500/40 hover:shadow-emerald-500/10',
    icon: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    badge: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
    value: 'text-emerald-300',
  },
  gold: {
    card: 'hover:border-amber-500/40 hover:shadow-amber-500/10',
    icon: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    badge: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
    value: 'text-amber-300',
  },
  yellow: {
    card: 'hover:border-amber-500/40 hover:shadow-amber-500/10',
    icon: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    badge: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
    value: 'text-amber-300',
  },
  red: {
    card: 'hover:border-rose-500/40 hover:shadow-rose-500/10',
    icon: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    badge: 'text-rose-300 bg-rose-500/10 border-rose-500/25',
    value: 'text-rose-300',
  },
  blue: {
    card: 'hover:border-blue-500/40 hover:shadow-blue-500/10',
    icon: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    badge: 'text-blue-300 bg-blue-500/10 border-blue-500/25',
    value: 'text-blue-300',
  },
  purple: {
    card: 'hover:border-purple-500/40 hover:shadow-purple-500/10',
    icon: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
    badge: 'text-purple-300 bg-purple-500/10 border-purple-500/25',
    value: 'text-purple-300',
  },
  cyan: {
    card: 'hover:border-cyan-500/40 hover:shadow-cyan-500/10',
    icon: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    badge: 'text-cyan-300 bg-cyan-500/10 border-cyan-500/25',
    value: 'text-cyan-300',
  },
};

export default function MetricCard({ title, value, subtitle, icon: Icon, badge, color = 'blue' }) {
  const tokens = COLOR_TOKENS[color] || COLOR_TOKENS.blue;

  return (
    <div
      className={`
        bg-gradient-to-br from-slate-900/90 to-slate-950/80
        border border-slate-800/80 rounded-2xl p-5
        flex flex-col justify-between
        group cursor-default
        transition-all duration-300
        hover:scale-[1.025] hover:shadow-xl
        ${tokens.card}
      `}
    >
      {/* Top Row: label + icon */}
      <div className="flex items-start justify-between">
        <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl border ${tokens.icon} group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Value */}
      <div className="my-3">
        <div className={`text-xl sm:text-2xl font-extrabold tracking-tight ${tokens.value}`}>
          {value !== undefined && value !== null && value !== '' ? value : 'N/A'}
        </div>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-1 truncate">{subtitle}</p>
        )}
      </div>

      {/* Badge */}
      {badge && (
        <div className="pt-2 border-t border-slate-800/60">
          <span className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${tokens.badge}`}>
            {badge}
          </span>
        </div>
      )}
    </div>
  );
}

import React from 'react';

export default function StatusBadge({ status }) {
  const config = {
    'En cours': { bg: 'bg-blue-50/80 dark:bg-blue-500/10 border-blue-200/50 dark:border-blue-500/20', text: 'text-blue-600 dark:text-blue-400', dot: 'bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]' },
    'Attente patient': { bg: 'bg-amber-50/80 dark:bg-amber-500/10 border-amber-200/50 dark:border-amber-500/20', text: 'text-amber-600 dark:text-amber-400', dot: 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' },
    'Attente médecin': { bg: 'bg-indigo-50/80 dark:bg-indigo-500/10 border-indigo-200/50 dark:border-indigo-500/20', text: 'text-indigo-600 dark:text-indigo-400', dot: 'bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.5)]' },
    'Terminée': { bg: 'bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-200/50 dark:border-emerald-500/20', text: 'text-emerald-600 dark:text-emerald-400', dot: 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' },
  };

  const current = config[status] || config['En cours'];

  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border backdrop-blur-sm ${current.bg} ${current.text}`}>
      <span className="relative flex h-2 w-2">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${current.dot.split(' ')[0]}`}></span>
        <span className={`relative inline-flex rounded-full h-2 w-2 ${current.dot}`}></span>
      </span>
      {status}
    </div>
  );
}
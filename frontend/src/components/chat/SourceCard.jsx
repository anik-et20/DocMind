import React from 'react';
import { FileText } from 'lucide-react';

/**
 * Clickable citation card
 * @param {object} source - Source metadata ({ document, page, text })
 * @param {Function} onClick - Action handler
 */
export default function SourceCard({ source, onClick }) {
  const { document, page } = source;

  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 py-2 px-3.5 rounded-xl border border-slate-200 hover:border-primary-400 bg-white hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:bg-slate-900/60 text-slate-700 hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-450 transition-all text-xs font-semibold shadow-sm hover:shadow"
    >
      <FileText className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />
      <span className="truncate max-w-[140px]">{document}</span>
      <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold ml-1 border border-slate-200/25">
        Page {page}
      </span>
    </button>
  );
}

import React from 'react';
import { HelpCircle } from 'lucide-react';

/**
 * Interactive question suggestion chip
 * @param {string} question - Question text
 * @param {Function} onClick - Action handler
 */
export default function SuggestedQuestion({ question, onClick }) {
  return (
    <button
      onClick={() => onClick(question)}
      className="flex items-start text-left gap-2.5 p-3.5 rounded-xl border border-slate-200 hover:border-primary-400 bg-white hover:bg-slate-50 dark:border-slate-800 dark:hover:border-slate-700 dark:bg-slate-900/40 text-slate-600 hover:text-primary-700 dark:text-slate-350 dark:hover:text-primary-400 transition-all text-xs font-semibold shadow-sm hover:shadow"
    >
      <HelpCircle className="w-4 h-4 text-slate-400 dark:text-slate-500 flex-shrink-0 mt-0.5" />
      <span className="leading-relaxed">{question}</span>
    </button>
  );
}

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useDocs } from '../../context/DocContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useDocs();

  return (
    <button
      onClick={toggleTheme}
      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500/25"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <Sun className="w-4.5 h-4.5 animate-pulse" />
      ) : (
        <Moon className="w-4.5 h-4.5" />
      )}
    </button>
  );
}

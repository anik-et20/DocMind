import React from 'react';
import { Brain } from 'lucide-react';

export default function LoadingMessage() {
  return (
    <div className="flex w-full gap-4 py-6 px-4 md:px-6 border-b border-slate-205/35 bg-slate-50/50 dark:bg-slate-950/20 transition-colors duration-300">
      
      {/* AI Avatar */}
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center shadow-md">
          <Brain className="w-4 h-4" />
        </div>
      </div>

      {/* Typing Bubble */}
      <div className="flex-1 space-y-4">
        <div className="flex items-center">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            DocuMind AI
          </span>
        </div>

        {/* Dynamic Typing Dots */}
        <div className="flex items-center gap-1.5 py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-150/40 dark:border-slate-800 rounded-2xl w-fit shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
      
    </div>
  );
}

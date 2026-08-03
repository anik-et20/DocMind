import React from 'react';
import { X, FileText, ExternalLink } from 'lucide-react';

/**
 * Slide-in panel displaying retrieved text content
 * @param {object} source - Selected source data ({ document, page, text })
 * @param {Function} onClose - Closes the drawer
 */
export default function SourcePanel({ source, onClose }) {
  if (!source) return null;

  const { document: docName, page, text } = source;

  return (
    <div className="fixed inset-y-0 right-0 z-50 flex pl-10 sm:pl-16">
      
      {/* Dark backdrop overlay click dismiss */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-slate-950/20 dark:bg-slate-950/50 backdrop-blur-xs transition-opacity" 
      />

      {/* Drawer Container Panel */}
      <div 
        className="w-screen max-w-md transform bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl transition-all flex flex-col h-full z-10 animate-slide-left"
        style={{
          animation: 'slideLeft 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-red-500" />
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Source Citation</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-650 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Metadata Card */}
          <div className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 space-y-2">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Document Name</p>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate mt-0.5">{docName}</p>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-slate-200/40 dark:border-slate-800/40">
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Location</p>
                <p className="text-xs font-extrabold text-indigo-650 dark:text-indigo-400 mt-0.5">Page {page}</p>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-400 font-bold">
                Match Confidence: High
              </span>
            </div>
          </div>

          {/* Retrieved Context Chunk Text */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-wider">
              Retrieved Context Segment
            </h4>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 shadow-sm relative overflow-hidden leading-relaxed">
              {/* Highlight accent bar */}
              <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary-500 to-indigo-500" />
              <p className="text-sm text-slate-600 dark:text-slate-300 italic whitespace-pre-wrap pl-2 select-text">
                "{text}"
              </p>
            </div>
          </div>

          {/* Highlight note indicator */}
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-normal">
            This paragraph was retrieved from the PDF using cosine vector search. The AI engine read this text segment in its context prompt to generate the answers seen in the chat conversation.
          </p>

        </div>

        {/* Action Button Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-950/30">
          <button
            onClick={() => alert('PDF Page Viewer: Future versions of DocuMind AI will open a PDF layout canvas rendering page ' + page + ' here.')}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-sm font-semibold hover:bg-primary-600 dark:hover:bg-primary-50 hover:text-white dark:hover:text-slate-950 transition-colors shadow-sm"
          >
            <ExternalLink className="w-4 h-4" />
            View Page {page} in Viewer
          </button>
        </div>

      </div>

      {/* Dynamic Keyframe style helper injection */}
      <style>{`
        @keyframes slideLeft {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}

import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useDocs } from '../../context/DocContext';

export default function ToastContainer() {
  const { toasts, removeToast } = useDocs();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const { id, message, type } = toast;
        
        let icon = <Info className="w-5 h-5 text-blue-500" />;
        let bgColor = 'bg-white dark:bg-slate-900 border-blue-100 dark:border-blue-900/50';
        
        if (type === 'success') {
          icon = <CheckCircle className="w-5 h-5 text-emerald-500" />;
          bgColor = 'bg-white dark:bg-slate-900 border-emerald-100 dark:border-emerald-950/50';
        } else if (type === 'error') {
          icon = <AlertCircle className="w-5 h-5 text-rose-500" />;
          bgColor = 'bg-white dark:bg-slate-900 border-rose-100 dark:border-rose-950/50';
        }

        return (
          <div
            key={id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-lg transition-all duration-300 animate-slide-in ${bgColor}`}
            style={{
              animation: 'slideIn 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div className="flex-shrink-0 mt-0.5">{icon}</div>
            <div className="flex-1 text-sm font-medium text-slate-800 dark:text-slate-200">
              {message}
            </div>
            <button
              onClick={() => removeToast(id)}
              className="flex-shrink-0 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
      
      {/* Dynamic Keyframe style helper injection */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

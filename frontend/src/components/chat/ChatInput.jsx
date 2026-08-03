import React, { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Loader2 } from 'lucide-react';

/**
 * Chat input box component
 * @param {boolean} disabled - Input lock indicator
 * @param {Function} onSend - Sends text query
 */
export default function ChatInput({ disabled, onSend }) {
  const [query, setQuery] = useState('');
  const textareaRef = useRef(null);

  // Auto grow textarea size based on text rows
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(120, textareaRef.current.scrollHeight)}px`;
    }
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim() || disabled) return;
    
    onSend(query);
    setQuery('');
    
    // Reset height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    // Send message on Enter without Shift
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="border-t border-slate-200/60 dark:border-slate-850/80 bg-white/90 dark:bg-slate-900/80 backdrop-blur-md px-4 py-4 md:px-6 md:py-6 transition-all duration-300">
      <div className="max-w-3xl mx-auto space-y-2">
        <form onSubmit={handleSubmit} className="relative flex items-end">
          
          {/* Text input area */}
          <textarea
            ref={textareaRef}
            rows={1}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder={
              disabled 
                ? "Searching vector database & writing response..." 
                : "Ask a question about your document..."
            }
            className="w-full pl-4 pr-12 py-3.5 max-h-32 text-sm text-slate-800 dark:text-slate-250 bg-white dark:bg-slate-950 border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25 dark:border-slate-800 dark:focus:border-primary-400 rounded-2xl outline-none transition-all resize-none shadow-inner"
          />

          {/* Submit action button */}
          <button
            type="submit"
            disabled={disabled || !query.trim()}
            className={`absolute right-2 bottom-2 p-2 rounded-xl transition-all shadow-sm ${
              disabled || !query.trim()
                ? 'bg-slate-50 text-slate-350 dark:bg-slate-900 dark:text-slate-700 cursor-not-allowed'
                : 'bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white'
            }`}
            aria-label="Send query"
          >
            {disabled ? (
              <Loader2 className="w-4.5 h-4.5 animate-spin" />
            ) : (
              <SendHorizontal className="w-4.5 h-4.5" />
            )}
          </button>

        </form>

        {/* Disclaimer message */}
        <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 font-semibold select-none">
          Answers are generated using facts retrieved from your document. DocuMind AI can make mistakes. Verify critical details.
        </p>
      </div>
    </div>
  );
}

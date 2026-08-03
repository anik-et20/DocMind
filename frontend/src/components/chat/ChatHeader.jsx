import React, { useState, useRef, useEffect } from 'react';
import { Menu, MoreVertical, FileText, Trash2, RotateCcw, Info, SidebarOpen } from 'lucide-react';
import { useDocs } from '../../context/DocContext';

export default function ChatHeader({ activeDoc, onClearChat }) {
  const { toggleSidebar, sidebarOpen, removeDocument } = useDocs();
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef && dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  if (!activeDoc) {
    return (
      <header className="h-16 border-b border-slate-200 dark:border-slate-850 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md flex items-center px-6 transition-all duration-300">
        <button
          onClick={toggleSidebar}
          className="p-2 -ml-2 mr-3 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <span className="text-sm font-semibold text-slate-400">No Document Selected</span>
      </header>
    );
  }

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-850 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md flex items-center justify-between px-6 z-10 transition-colors duration-300">
      <div className="flex items-center gap-3 min-w-0">
        {/* Toggle Sidebar Button */}
        {(!sidebarOpen || window.innerWidth < 768) && (
          <button
            onClick={toggleSidebar}
            className="p-2 -ml-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        {/* File Stats */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="bg-red-50 dark:bg-red-950/20 text-red-500 p-1.5 rounded-lg border border-red-100/50 dark:border-red-950/40 hidden sm:block">
            <FileText className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[160px] sm:max-w-xs md:max-w-md">
              {activeDoc.name}
            </h1>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
              {activeDoc.pages} pages • {activeDoc.chunks} chunks • Ready
            </p>
          </div>
        </div>
      </div>

      {/* Action Dropdown Menu */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
          aria-label="Document options"
        >
          <MoreVertical className="w-5 h-5" />
        </button>

        {menuOpen && (
          <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-50 animate-fade-in">
            {/* Show Index Info */}
            <button
              onClick={() => {
                setMenuOpen(false);
                alert(`Index Info:\n- Document: ${activeDoc.name}\n- Total Pages: ${activeDoc.pages}\n- Semantic Chunks: ${activeDoc.chunks}\n- Size: ${activeDoc.size}\n- Uploaded: ${activeDoc.uploadedAt}`);
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-semibold transition-colors"
            >
              <Info className="w-4 h-4 text-slate-400" />
              Document Properties
            </button>

            {/* Clear Chats */}
            <button
              onClick={() => {
                setMenuOpen(false);
                onClearChat();
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-slate-400" />
              Clear Conversation
            </button>

            <div className="h-px bg-slate-100 dark:bg-slate-850 my-1" />

            {/* Delete Document */}
            <button
              onClick={() => {
                setMenuOpen(false);
                if (confirm(`Remove index for "${activeDoc.name}"?`)) {
                  removeDocument(activeDoc.id);
                }
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-rose-600 dark:text-rose-450 hover:bg-rose-50 dark:hover:bg-rose-950/20 font-semibold transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete Search Index
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

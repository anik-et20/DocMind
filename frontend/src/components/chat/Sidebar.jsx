import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BrainCircuit, FileText, Plus, Trash2, Settings, SidebarClose, SidebarOpen } from 'lucide-react';
import { useDocs } from '../../context/DocContext';
import ThemeToggle from '../common/ThemeToggle';

export default function Sidebar() {
  const {
    documents,
    activeDocId,
    setActiveDoc,
    removeDocument,
    sidebarOpen,
    toggleSidebar
  } = useDocs();
  const navigate = useNavigate();

  return (
    <>
      {/* Sidebar Container */}
      <aside
        className={`fixed md:relative top-0 bottom-0 left-0 z-40 w-72 border-r border-slate-200 dark:border-slate-850 bg-white dark:bg-[#080b11] transition-all duration-300 flex flex-col ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0 md:w-0 overflow-hidden md:border-r-0'
        }`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 dark:border-slate-850">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-primary-600 dark:bg-primary-500 text-white p-1.5 rounded-lg">
              <BrainCircuit className="w-4 h-4" />
            </div>
            <span className="font-bold text-base tracking-tight text-slate-800 dark:text-white">
              DocuMind <span className="text-primary-600 dark:text-primary-400">AI</span>
            </span>
          </Link>
          <button
            onClick={toggleSidebar}
            className="hidden md:flex p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            title="Collapse Sidebar"
          >
            <SidebarClose className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Action Button: Upload */}
        <div className="p-4">
          <button
            onClick={() => navigate('/upload')}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-950 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm hover:bg-primary-600 dark:hover:bg-primary-100 hover:text-white transition-all shadow-sm group"
          >
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
            Upload Document
          </button>
        </div>

        {/* Document List */}
        <div className="flex-1 overflow-y-auto px-3 space-y-4">
          <div>
            <div className="px-3 mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Documents
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 font-bold">
                {documents.length}
              </span>
            </div>

            {documents.length === 0 ? (
              <div className="px-3 py-6 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                <p className="text-xs text-slate-400 dark:text-slate-500">No documents indexed yet.</p>
                <Link to="/upload" className="text-xs font-semibold text-primary-500 dark:text-primary-400 hover:underline mt-1 inline-block">
                  Upload now
                </Link>
              </div>
            ) : (
              <div className="space-y-1">
                {documents.map((doc) => {
                  const isActive = doc.id === activeDocId;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setActiveDoc(doc.id)}
                      className={`group relative flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all ${
                        isActive
                          ? 'bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800/40 text-slate-900 dark:text-white'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-900/30 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 pr-6">
                        <FileText className={`w-4 h-4 flex-shrink-0 ${
                          isActive ? 'text-red-500' : 'text-slate-400'
                        }`} />
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">
                            {doc.name}
                          </p>
                          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                            {doc.pages} pages
                          </p>
                        </div>
                      </div>

                      {/* Delete button (displays on group hover or if active) */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Remove index for "${doc.name}"?`)) {
                            removeDocument(doc.id);
                          }
                        }}
                        className="absolute right-2 opacity-0 group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                        title="Delete Index"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => alert('Settings: Model parameters and retrieval top-k values can be configured here in the future.')}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-950 transition-colors shadow-sm"
              title="Workspace Settings"
            >
              <Settings className="w-4.5 h-4.5" />
            </button>
            <ThemeToggle />
          </div>
          
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            v1.0.0
          </div>
        </div>
      </aside>

      {/* Backdrop for Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 z-30 bg-slate-950/30 dark:bg-slate-950/60 backdrop-blur-sm md:hidden"
        />
      )}
    </>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-[#080b11] border-t border-slate-200 dark:border-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-600 dark:bg-primary-500 text-white p-1.5 rounded-lg">
                <BrainCircuit className="w-4.5 h-4.5" />
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
                DocuMind <span className="text-primary-600 dark:text-primary-400">AI</span>
              </span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
              Understand files instantly. DocuMind uses semantic vector search and generative neural networks to turn static PDFs into living conversations.
            </p>
          </div>

          {/* Links Column 1 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/upload" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Upload PDF
                </Link>
              </li>
              <li>
                <Link to="/chat" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Chat Workspace
                </Link>
              </li>
              <li>
                <a href="#features" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Pricing (Mock)
                </a>
              </li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div>
            <h3 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  GitHub
                </a>
              </li>
              <li>
                <span className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-pointer">
                  Terms of Service
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            &copy; {new Date().getFullYear()} DocuMind AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 transition-colors cursor-pointer">
              English (US)
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500 hover:text-slate-600 transition-colors cursor-pointer">
              Status: Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

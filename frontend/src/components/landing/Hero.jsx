import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Sparkles, MessageSquare, ShieldCheck, Database } from 'lucide-react';

export default function Hero() {
  const handleScrollToHowItWorks = (e) => {
    e.preventDefault();
    const element = document.getElementById('how-it-works');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#0b0f19] dark:via-slate-950/30 dark:to-[#0b0f19] transition-colors duration-300">
      {/* Abstract Background Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary-300/10 dark:bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-secondary-300/15 dark:bg-secondary-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6 md:space-y-8 z-10">
            {/* Promo Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 dark:bg-primary-950/50 border border-primary-100 dark:border-primary-900/50 text-xs font-semibold text-primary-700 dark:text-primary-300 animate-fade-in shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen RAG Intelligence</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              Chat With Your <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-primary-600 via-indigo-600 to-indigo-500 dark:from-primary-400 dark:via-indigo-400 dark:to-indigo-300 bg-clip-text text-transparent">
                Documents Using AI
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Upload your PDFs, ask questions, and get accurate answers grounded in your documents with real-time source citations.
            </p>

            {/* Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                to="/upload"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold transition-all shadow-md shadow-primary-500/10 hover:shadow-primary-500/20 transform hover:-translate-y-0.5"
              >
                Upload Your Document
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#how-it-works"
                onClick={handleScrollToHowItWorks}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 font-semibold transition-all hover:bg-slate-50 dark:hover:bg-slate-950 shadow-sm"
              >
                See How It Works
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 sm:pt-10 border-t border-slate-100 dark:border-slate-900 flex flex-wrap justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4.5 h-4.5 text-primary-500" />
                <span>100% Encrypted</span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="w-4.5 h-4.5 text-secondary-500" />
                <span>Local Search Indexes</span>
              </div>
            </div>
          </div>

          {/* Right RAG Abstract Flow Column */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end select-none">
            <div className="relative w-full max-w-[420px] aspect-[10/11] p-6 rounded-3xl border border-slate-200/60 dark:border-slate-800/60 bg-white/70 dark:bg-slate-900/50 backdrop-blur-md shadow-2xl">
              
              {/* Grid Background overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] rounded-3xl opacity-60" />

              {/* Mock PDF Card (Top Left) */}
              <div className="absolute top-6 left-6 right-6 p-4 rounded-2xl border border-slate-100 dark:border-slate-850 bg-slate-50 dark:bg-slate-950/80 shadow-md flex items-center gap-3 animate-pulse-slow">
                <div className="bg-red-100 dark:bg-red-950/50 text-red-600 dark:text-red-400 p-2.5 rounded-xl">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate">research_paper.pdf</p>
                  <p className="text-xs text-slate-400">18 pages • Ready</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>

              {/* Connecting Vector Lines with traveling pulse nodes */}
              <div className="absolute top-28 bottom-32 left-1/2 w-0.5 bg-gradient-to-b from-primary-500 to-indigo-500 dark:from-primary-400 dark:to-indigo-500 opacity-30 flex items-center justify-center">
                <span className="absolute top-1/4 w-3 h-3 rounded-full bg-primary-500 animate-ping" />
                <span className="absolute bottom-1/4 w-3 h-3 rounded-full bg-indigo-500 animate-ping" />
              </div>

              {/* Retrieval Search Action Node (Middle Floating) */}
              <div className="absolute top-1/2 left-12 right-12 -translate-y-1/2 p-3.5 rounded-2xl border border-dashed border-indigo-300 dark:border-indigo-850 bg-indigo-50/50 dark:bg-indigo-950/20 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <Database className="w-4 h-4 text-indigo-500 animate-spin" style={{ animationDuration: '6s' }} />
                  <span>Semantic Vector Retrieval...</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 font-bold">
                  Score: 0.94
                </span>
              </div>

              {/* Chat Message Output (Bottom Left/Right) */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg flex gap-3 transform hover:scale-[1.02] transition-transform">
                <div className="bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 p-2 rounded-xl h-fit">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="space-y-2 flex-1">
                  <div className="h-2 w-16 bg-slate-200 dark:bg-slate-700 rounded-full" />
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                    "Retrieval-Augmented Generation yields accurate responses using grounded citations..."
                  </p>
                  <div className="flex gap-2 pt-1">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 font-semibold border border-slate-200/30">
                      Doc 1 • Page 6
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

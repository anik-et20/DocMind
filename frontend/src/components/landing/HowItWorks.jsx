import React from 'react';
import { UploadCloud, Binary, HelpCircle, FileCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Upload PDF',
      desc: 'Drag & drop your files. Supports PDFs up to 20MB.',
      icon: UploadCloud,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/30'
    },
    {
      num: '02',
      title: 'Document processed',
      desc: 'Content is parsed, chunked, and stored in vector indexes.',
      icon: Binary,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/30'
    },
    {
      num: '03',
      title: 'Ask questions',
      desc: 'Type natural questions and suggestions to search details.',
      icon: HelpCircle,
      color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/30'
    },
    {
      num: '04',
      title: 'Receive AI answers',
      desc: 'Answers are generated directly with exact source links.',
      icon: FileCheck,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-slate-50 dark:bg-[#070b11] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            How DocuMind AI Works
          </h2>
          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400">
            A state-of-the-art vector pipeline processes files and generates grounded responses.
          </p>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          
          {/* Horizontal connecting line (Desktop only) */}
          <div className="hidden md:block absolute top-[44px] left-[12%] right-[12%] h-0.5 bg-slate-200 dark:bg-slate-800 z-0" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center relative z-10 group">
                {/* Step Circle & Icon */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-slate-200/40 dark:border-slate-800/40 hover:scale-110 hover:shadow-md transition-all duration-300 ${step.color} mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>

                {/* Step Number Tag */}
                <span className="text-xs font-bold text-primary-500 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/60 px-2 py-0.5 rounded-full mb-3">
                  Step {step.num}
                </span>

                {/* Text Description */}
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

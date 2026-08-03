import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, FileText, ArrowRight, Zap } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import Hero from '../components/landing/Hero';
import FeatureCard from '../components/landing/FeatureCard';
import HowItWorks from '../components/landing/HowItWorks';

export default function Home() {
  const features = [
    {
      iconName: 'Search',
      title: 'Smart Document Search',
      description: 'Find relevant information using semantic search instead of basic keyword matching. Handles synonyms and complex contexts.'
    },
    {
      iconName: 'Brain',
      title: 'AI-Powered Answers',
      description: 'Receive clear, structured answers synthesized using the actual text segments retrieved from your PDF files.'
    },
    {
      iconName: 'FileText',
      title: 'Source Citations',
      description: 'Inspect exact pages and quotes matching the generated answer. Never trust hallucinations again; verify instantly.'
    },
    {
      iconName: 'Zap',
      title: 'Fast PDF Processing',
      description: 'Convert heavy document manuals or textbooks into high-speed vector embeddings ready for querying in seconds.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300 flex flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <section id="features" className="py-20 md:py-28 bg-white dark:bg-[#0b0f19] border-t border-slate-100 dark:border-slate-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-950/40 px-3 py-1 rounded-full">
                Features
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                Turn Documents Into Conversations
              </h2>
              <p className="text-base md:text-lg text-slate-550 dark:text-slate-400">
                DocuMind is equipped with semantic search indexes to read, extract, and reference text instantly.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, idx) => (
                <FeatureCard
                  key={idx}
                  iconName={feature.iconName}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>

          </div>
        </section>

        {/* How It Works Timeline */}
        <HowItWorks />

        {/* Bottom CTA Block */}
        <section className="relative py-20 md:py-24 overflow-hidden bg-gradient-to-r from-primary-900 to-indigo-900 text-white dark:from-[#080b11] dark:to-[#0c101c] border-t border-slate-205 dark:border-slate-900 transition-colors duration-350">
          {/* Subtle bg vector */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] dark:bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
          
          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Ready to Turn Your Documents <br className="hidden sm:inline" />
              Into Active Conversations?
            </h2>
            <p className="text-base md:text-lg text-primary-100 dark:text-slate-400 max-w-2xl mx-auto">
              Upload your files, extract parameters, synthesize study guides, and retrieve semantic answers in real-time.
            </p>
            <div className="pt-2">
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-900 dark:text-slate-900 font-bold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Upload Your First PDF
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

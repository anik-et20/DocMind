import React from 'react';
import * as Icons from 'lucide-react';

/**
 * Reusable feature card for landing page
 * @param {string} iconName - Name of the Lucide icon to draw
 * @param {string} title - Card title
 * @param {string} description - Card copy
 */
export default function FeatureCard({ iconName, title, description }) {
  const Icon = Icons[iconName] || Icons.HelpCircle;

  return (
    <div className="group relative p-8 rounded-2xl border border-slate-200/60 dark:border-slate-850 bg-white dark:bg-slate-900/50 hover:bg-slate-50/50 dark:hover:bg-slate-900 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
      {/* Icon Wrapper */}
      <div className="inline-flex p-3 rounded-xl bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 mb-5">
        <Icon className="w-6 h-6" />
      </div>

      {/* Feature Text */}
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

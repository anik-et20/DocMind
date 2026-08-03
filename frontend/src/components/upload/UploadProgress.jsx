import React from 'react';
import { FileText, Loader2, Check } from 'lucide-react';

/**
 * File card and pipeline processing progress UI
 * @param {object} file - Raw File object
 * @param {string} stage - Current pipeline stage ('uploading' | 'processing' | 'embedding' | 'ready')
 * @param {number} progress - Overall percentage (0-100)
 * @param {string} statusMessage - Informational message
 * @param {Function} onCancel - Trigger cancellation
 */
export default function UploadProgress({ file, stage, progress, statusMessage, onCancel }) {
  const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);

  // Define steps
  const steps = [
    { key: 'uploading', label: 'Uploading file' },
    { key: 'processing', label: 'Extracting text layout' },
    { key: 'embedding', label: 'Generating vector index' },
    { key: 'ready', label: 'Finished indexing' }
  ];

  // Helper to determine step status
  const getStepStatus = (stepKey, currentStage) => {
    const stageOrder = ['uploading', 'processing', 'embedding', 'ready'];
    const stepIdx = stageOrder.indexOf(stepKey);
    const currentIdx = stageOrder.indexOf(currentStage);

    if (currentIdx > stepIdx) return 'completed';
    if (currentIdx === stepIdx) return 'active';
    return 'pending';
  };

  return (
    <div className="w-full border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/40 p-6 space-y-6 shadow-sm">
      
      {/* File Details Card Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-500 rounded-xl border border-red-100 dark:border-red-950/50">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] sm:max-w-[400px]">
              {file.name}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {sizeInMB} MB • PDF Document
            </p>
          </div>
        </div>
        {stage !== 'ready' && (
          <button
            onClick={onCancel}
            className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 font-semibold px-3 py-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
        )}
      </div>

      {/* RAG pipeline steps tracking */}
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          <span>Processing Pipeline</span>
          <span>{progress}%</span>
        </div>

        {/* Global Progress Bar */}
        <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 transition-all duration-300 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Step Nodes Status List */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-2">
          {steps.map((step) => {
            const status = getStepStatus(step.key, stage);
            
            let nodeIcon = <div className="w-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700" />;
            let labelStyle = 'text-slate-400 dark:text-slate-500';

            if (status === 'completed') {
              nodeIcon = (
                <div className="w-5 h-5 rounded-full bg-emerald-500 dark:bg-emerald-600 flex items-center justify-center text-white">
                  <Check className="w-3.5 h-3.5 font-bold" />
                </div>
              );
              labelStyle = 'text-slate-600 dark:text-slate-400 font-medium';
            } else if (status === 'active') {
              nodeIcon = (
                <Loader2 className="w-5 h-5 text-primary-500 animate-spin" />
              );
              labelStyle = 'text-slate-800 dark:text-slate-200 font-bold';
            }

            return (
              <div key={step.key} className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2">
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  {nodeIcon}
                </div>
                <div className="text-xs sm:text-[11px] leading-tight">
                  <p className={labelStyle}>{step.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Pipeline Log Message */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-850 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
        {stage !== 'ready' && <Loader2 className="w-3 h-3 text-slate-400 animate-spin" />}
        <span>{statusMessage}</span>
      </div>

    </div>
  );
}

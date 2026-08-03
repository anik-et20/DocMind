import React, { useState, useRef } from 'react';
import { UploadCloud, FileText, AlertCircle } from 'lucide-react';

/**
 * Drag and drop file uploader component
 * @param {Function} onFileSelected - Callback triggered when file passes verification
 */
export default function FileUploader({ onFileSelected }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const validateAndProcessFile = (file) => {
    setError(null);
    
    // Check file type
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setError('Only PDF documents are supported.');
      return;
    }

    // Check size limit (20 MB)
    const maxSizeBytes = 20 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError('File is too large. Maximum size allowed is 20 MB.');
      return;
    }

    onFileSelected(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragActive(true);
    } else if (e.type === 'dragleave') {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="w-full space-y-4">
      {/* Drag & Drop Container */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerFileInput}
        className={`w-full min-h-[300px] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all duration-300 ${
          isDragActive
            ? 'border-primary-500 bg-primary-50/30 dark:border-primary-400 dark:bg-primary-950/10 scale-[1.01] shadow-inner'
            : 'border-slate-300 hover:border-primary-400 bg-white dark:bg-slate-900/40 dark:border-slate-800 dark:hover:border-slate-700 shadow-sm'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="space-y-4 flex flex-col items-center">
          {/* Animated Icon */}
          <div className={`p-4 rounded-full bg-slate-50 dark:bg-slate-900 text-slate-400 transition-colors duration-300 border border-slate-100 dark:border-slate-800 ${
            isDragActive ? 'text-primary-600 dark:text-primary-400 bg-white dark:bg-slate-950 scale-110 shadow-sm' : ''
          }`}>
            <UploadCloud className="w-10 h-10 animate-pulse-slow" />
          </div>

          <div className="space-y-1">
            <p className="text-base font-semibold text-slate-800 dark:text-slate-200">
              Drag & drop your PDF here
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500">
              or
            </p>
          </div>

          <button
            type="button"
            className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-700 dark:text-slate-300 text-sm font-semibold transition-colors shadow-sm"
          >
            Browse Files
          </button>

          <p className="text-xs text-slate-400 dark:text-slate-500">
            PDF files only • Maximum 20 MB
          </p>
        </div>
      </div>

      {/* Error Alert Box */}
      {error && (
        <div className="p-4 rounded-xl border border-rose-100 dark:border-rose-950 bg-rose-50/50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 flex items-start gap-3 text-sm font-medium animate-shake">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}

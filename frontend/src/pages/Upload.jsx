import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronLeft, FileText, BarChart3, Clock, Database, Layers } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import FileUploader from '../components/upload/FileUploader';
import UploadProgress from '../components/upload/UploadProgress';
import { api } from '../services/api';
import { useDocs } from '../context/DocContext';

export default function Upload() {
  const navigate = useNavigate();
  const { addDocument } = useDocs();

  // Uploader UI state
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pipelineStage, setPipelineStage] = useState('uploading'); // 'uploading' | 'processing' | 'embedding' | 'ready'
  const [progressPercent, setProgressPercent] = useState(0);
  const [logMessage, setLogMessage] = useState('');
  const [processingStats, setProcessingStats] = useState(null);

  // Triggered when file matches type & size checks
  const handleFileSelected = async (selectedFile) => {
    setFile(selectedFile);
    setIsProcessing(true);
    setProgressPercent(0);
    setPipelineStage('uploading');
    setLogMessage('Initializing RAG processing indexer...');

    const startTime = performance.now();

    try {
      // Connect to the API mock pipeline
      const docMetadata = await api.uploadDocument(selectedFile, (step) => {
        setPipelineStage(step.stage);
        setProgressPercent(step.progress);
        setLogMessage(step.message);
      });

      const endTime = performance.now();
      const processDuration = ((endTime - startTime) / 1000).toFixed(1);

      // Save statistical outcomes
      setProcessingStats({
        ...docMetadata,
        duration: `${processDuration}s`
      });

    } catch (error) {
      setIsProcessing(false);
      setFile(null);
      alert('Pipeline indexer failed: ' + error.message);
    }
  };

  const handleCancel = () => {
    setFile(null);
    setIsProcessing(false);
    setProgressPercent(0);
  };

  const handleStartChatting = () => {
    if (processingStats) {
      addDocument(processingStats); // Appends to active documents context
      navigate('/chat');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] transition-colors duration-300 flex flex-col">
      {/* Navigation */}
      <Navbar />

      {/* Main Upload Space */}
      <main className="flex-grow pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          {/* Back Nav Link */}
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 mb-6 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Home
          </button>

          {/* Heading */}
          <div className="text-center sm:text-left space-y-2 mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Upload Your Document
            </h1>
            <p className="text-sm md:text-base text-slate-555 dark:text-slate-400">
              Upload a PDF document and start querying its contents using semantic semantic indexing.
            </p>
          </div>

          {/* Upload Interactive Card */}
          <div className="space-y-6">
            {!file && (
              <FileUploader onFileSelected={handleFileSelected} />
            )}

            {file && isProcessing && pipelineStage !== 'ready' && (
              <UploadProgress
                file={file}
                stage={pipelineStage}
                progress={progressPercent}
                statusMessage={logMessage}
                onCancel={handleCancel}
              />
            )}

            {/* Success state display */}
            {file && pipelineStage === 'ready' && processingStats && (
              <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 rounded-2xl p-6 md:p-8 shadow-md space-y-8 animate-fade-in">
                
                {/* Header Alert */}
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center animate-bounce-slow">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white">
                      Document successfully processed
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold">
                      Your document has been scanned and converted into vector embeddings.
                    </p>
                  </div>
                </div>

                {/* File Statistics Panel */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-slate-50 dark:bg-slate-950/60 rounded-xl border border-slate-100 dark:border-slate-850">
                  {/* Name */}
                  <div className="col-span-2 space-y-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-slate-450" />
                      Filename
                    </p>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate pr-4">
                      {processingStats.name}
                    </p>
                  </div>
                  
                  {/* Pages */}
                  <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800 pt-3 sm:pt-0 sm:pl-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-slate-450" />
                      Total Pages
                    </p>
                    <p className="text-sm font-extrabold text-slate-800 dark:text-white">
                      {processingStats.pages}
                    </p>
                  </div>

                  {/* Chunks */}
                  <div className="space-y-1 border-t sm:border-t-0 sm:border-l border-slate-200/50 dark:border-slate-800 pt-3 sm:pt-0 sm:pl-4">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Database className="w-3.5 h-3.5 text-slate-450" />
                      Vector Chunks
                    </p>
                    <p className="text-sm font-extrabold text-slate-800 dark:text-white">
                      {processingStats.chunks}
                    </p>
                  </div>
                </div>

                {/* Additional parameters */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span>Processing Duration: <strong>{processingStats.duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-slate-400" />
                    <span>Avg Chunk Density: <strong>512 tokens</strong></span>
                  </div>
                </div>

                {/* Primary CTA */}
                <button
                  onClick={handleStartChatting}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-primary-600 hover:bg-primary-750 text-white font-bold transition-all shadow-md shadow-primary-500/10 hover:shadow-primary-500/20 transform hover:-translate-y-0.5"
                >
                  Start Chatting
                  <ArrowRight className="w-5 h-5" />
                </button>

              </div>
            )}
          </div>

        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

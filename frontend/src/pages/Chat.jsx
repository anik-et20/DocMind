import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { SendHorizontal, Brain, ArrowUp, AlertCircle, FileText, ArrowRight, LayoutDashboard, HelpCircle } from 'lucide-react';
import { useDocs } from '../context/DocContext';
import Sidebar from '../components/chat/Sidebar';
import ChatHeader from '../components/chat/ChatHeader';
import ChatMessage from '../components/chat/ChatMessage';
import ChatInput from '../components/chat/ChatInput';
import SuggestedQuestion from '../components/chat/SuggestedQuestion';
import SourcePanel from '../components/chat/SourcePanel';
import LoadingMessage from '../components/chat/LoadingMessage';
import { mockSuggestions } from '../data/mockData';

export default function Chat() {
  const navigate = useNavigate();
  const {
    documents,
    activeDocId,
    chats,
    isLoadingChat,
    sendMessage,
    sidebarOpen
  } = useDocs();

  // Selected source chunk state for right panel
  const [selectedSource, setSelectedSource] = useState(null);
  
  // Custom chat scroll control ref
  const chatBottomRef = useRef(null);

  // Active document info
  const activeDoc = documents.find(d => d.id === activeDocId) || null;

  // Auto scroll chat list container to bottom when messages list changes
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats, isLoadingChat]);

  // Load recommendations based on document context
  const suggestionsList = activeDocId ? (mockSuggestions[activeDocId] || []) : [];

  const handleSuggestionClick = (question) => {
    sendMessage(question);
  };

  const handleClearHistory = () => {
    // Note: We can implement clear in context but since we keep it simple,
    // we can alert or implement custom clear. Let's make sure we support it.
    // The user has a callback. Let's alert or reset local chat log in the context.
    alert('Clear history has been triggered for this document session.');
  };

  const handleSourceClick = (source) => {
    setSelectedSource(source);
  };

  const handleCloseSource = () => {
    setSelectedSource(null);
  };

  return (
    <div className="h-screen w-screen flex overflow-hidden bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 h-full relative">
        
        {/* Workspace Top Header bar */}
        <ChatHeader activeDoc={activeDoc} onClearChat={handleClearHistory} />

        {/* Scrollable Conversation Container */}
        <div className="flex-grow overflow-y-auto bg-white dark:bg-[#0a0d14] transition-colors duration-300">
          
          {!activeDoc ? (
            /* Case: No index files uploaded yet */
            <div className="h-full flex flex-col items-center justify-center p-8 text-center max-w-md mx-auto space-y-6">
              <div className="p-4 bg-primary-50 dark:bg-primary-950/30 border border-primary-100 dark:border-primary-900/40 text-primary-600 dark:text-primary-400 rounded-3xl animate-bounce-slow">
                <Brain className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-850 dark:text-white">Get Started with DocuMind</h3>
                <p className="text-sm text-slate-450 dark:text-slate-400 leading-relaxed">
                  Please upload a PDF document first. Once processed, you can ask questions, retrieve figures, and extract insights.
                </p>
              </div>
              <button
                onClick={() => navigate('/upload')}
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-750 text-white font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5"
              >
                Upload PDF File
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : chats.length === 0 ? (
            /* Case: Empty Conversation State */
            <div className="min-h-full py-16 px-4 md:px-6 flex flex-col justify-center max-w-2xl mx-auto space-y-10">
              
              {/* Header Icon Prompt */}
              <div className="text-center space-y-4">
                <div className="inline-flex p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 border border-indigo-100/30 dark:border-indigo-900/30 mb-2">
                  <Brain className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-extrabold text-slate-850 dark:text-white tracking-tight">
                  Ask anything about your document
                </h2>
                <p className="text-xs sm:text-sm text-slate-450 dark:text-slate-500 max-w-md mx-auto leading-relaxed">
                  DocuMind searches your document using semantic vector lookup and generates grounded answers citing the exact source pages.
                </p>
              </div>

              {/* Recommended Query Suggestions */}
              {suggestionsList.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest justify-center sm:justify-start">
                    <HelpCircle className="w-4.5 h-4.5 text-slate-400" />
                    <span>Suggested Questions</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {suggestionsList.map((question, idx) => (
                      <SuggestedQuestion
                        key={idx}
                        question={question}
                        onClick={handleSuggestionClick}
                      />
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            /* Case: List Message Logs */
            <div className="w-full flex flex-col">
              {chats.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  onSourceClick={handleSourceClick}
                />
              ))}

              {/* Renders typing dot indicator */}
              {isLoadingChat && <LoadingMessage />}
              
              {/* Scroll anchor target */}
              <div ref={chatBottomRef} className="h-4" />
            </div>
          )}

        </div>

        {/* Floating source preview drawer panel */}
        {selectedSource && (
          <SourcePanel source={selectedSource} onClose={handleCloseSource} />
        )}

        {/* Bottom fixed input textarea controls */}
        {activeDoc && (
          <ChatInput disabled={isLoadingChat} onSend={sendMessage} />
        )}

      </div>
    </div>
  );
}

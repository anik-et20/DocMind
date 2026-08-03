import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const DocContext = createContext();

export const useDocs = () => useContext(DocContext);

export const DocProvider = ({ children }) => {
  // Theme Management
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('docmind-theme');
    if (savedTheme) return savedTheme;
    // System preference fallback
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemPrefersDark ? 'dark' : 'light';
  });

  // Apply theme to document element
  useEffect(() => {
    const root = window.document.documentElement;
    const body = window.document.body;
    if (theme === 'dark') {
      root.classList.add('dark');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      body.classList.remove('dark');
    }
    localStorage.setItem('docmind-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // State definitions
  const [documents, setDocuments] = useState([]);
  const [activeDocId, setActiveDocId] = useState(null);
  const [chats, setChats] = useState({}); // { [docId]: [ { sender: 'user'|'ai', text, sources: [...] } ] }
  const [loadingChats, setLoadingChats] = useState({}); // { [docId]: boolean }
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Load initial documents
  useEffect(() => {
    const loadInitialDocs = async () => {
      try {
        const docs = await api.getDocuments();
        setDocuments(docs);
        if (docs.length > 0) {
          setActiveDocId(docs[0].id);
        }
      } catch (err) {
        showToast('Failed to load initial documents', 'error');
      }
    };
    loadInitialDocs();
  }, []);

  // Toast utilities
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    // Auto remove toast after 3 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Document actions
  const addDocument = (newDoc) => {
    setDocuments(prev => [newDoc, ...prev]);
    setActiveDocId(newDoc.id);
    showToast(`"${newDoc.name}" processed successfully!`, 'success');
  };

  const removeDocument = async (docId) => {
    const docToDelete = documents.find(d => d.id === docId);
    if (!docToDelete) return;
    
    try {
      await api.deleteDocument(docId);
      setDocuments(prev => prev.filter(d => d.id !== docId));
      
      // If we deleted the active document, select another one
      if (activeDocId === docId) {
        const remaining = documents.filter(d => d.id !== docId);
        setActiveDocId(remaining.length > 0 ? remaining[0].id : null);
      }
      
      // Clear chats for this document
      setChats(prev => {
        const updated = { ...prev };
        delete updated[docId];
        return updated;
      });

      showToast(`Document "${docToDelete.name}" deleted.`, 'info');
    } catch (err) {
      showToast('Failed to delete document', 'error');
    }
  };

  const setActiveDoc = (docId) => {
    setActiveDocId(docId);
    // Close sidebar on mobile when document is selected
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  // Chat message submission
  const sendMessage = async (text) => {
    if (!activeDocId || !text.trim()) return;

    const query = text.trim();
    const docId = activeDocId;

    // Grab history context before state updates
    const currentHistory = (chats[docId] || [])
      .filter(msg => !msg.isError)
      .map(msg => ({
        sender: msg.sender,
        text: msg.text
      }));

    // 1. Append User Message
    const userMsg = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date()
    };

    setChats(prev => ({
      ...prev,
      [docId]: [...(prev[docId] || []), userMsg]
    }));

    // 2. Set loading state
    setLoadingChats(prev => ({
      ...prev,
      [docId]: true
    }));

    try {
      // 3. Request AI response with history context
      const response = await api.sendMessage(docId, query, currentHistory);

      // 4. Append AI response
      const aiMsg = {
        id: `msg-ai-${Date.now()}`,
        sender: 'ai',
        text: response.answer,
        sources: response.sources || [],
        timestamp: new Date()
      };

      setChats(prev => ({
        ...prev,
        [docId]: [...(prev[docId] || []), aiMsg]
      }));
    } catch (err) {
      // Append error message
      const errorMsg = {
        id: `msg-err-${Date.now()}`,
        sender: 'ai',
        text: 'Sorry, I encountered an error while searching for an answer. Please try again.',
        sources: [],
        isError: true,
        timestamp: new Date()
      };
      setChats(prev => ({
        ...prev,
        [docId]: [...(prev[docId] || []), errorMsg]
      }));
      showToast('Error generating AI answer', 'error');
    } finally {
      setLoadingChats(prev => ({
        ...prev,
        [docId]: false
      }));
    }
  };

  return (
    <DocContext.Provider
      value={{
        theme,
        toggleTheme,
        documents,
        activeDocId,
        setActiveDoc,
        chats: chats[activeDocId] || [],
        isLoadingChat: loadingChats[activeDocId] || false,
        addDocument,
        removeDocument,
        sendMessage,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar: () => setSidebarOpen(prev => !prev),
        toasts,
        showToast,
        removeToast
      }}
    >
      {children}
    </DocContext.Provider>
  );
};

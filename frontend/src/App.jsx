import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DocProvider } from './context/DocContext';
import Home from './pages/Home';
import Upload from './pages/Upload';
import Chat from './pages/Chat';
import ToastContainer from './components/common/Toast';

export default function App() {
  return (
    <DocProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
        
        {/* Render status alerts globally across all views */}
        <ToastContainer />
      </BrowserRouter>
    </DocProvider>
  );
}

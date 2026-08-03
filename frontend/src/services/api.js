const API_BASE_URL = 'http://localhost:8000';

/**
 * Service client connecting the Vite frontend to the FastAPI + LangChain RAG backend.
 */
export const api = {
  /**
   * Upload a PDF file to the backend vector indexing pipeline.
   * Simulates steps to update the UI progress bar while wait-resolving the POST request.
   * @param {File} file - PDF file to upload
   * @param {Function} onProgress - Progress status callback
   * @returns {Promise<object>} Document metadata
   */
  async uploadDocument(file, onProgress = () => {}) {
    onProgress({ stage: 'uploading', progress: 10, message: 'Uploading PDF to server...' });
    
    // Prepare multipart form upload payload
    const formData = new FormData();
    formData.append('file', file);
    
    // Begin API upload request
    const uploadPromise = fetch(`${API_BASE_URL}/api/documents`, {
      method: 'POST',
      body: formData
    });
    
    // Simulate steps in parallel to keep UI loading bar lively
    await new Promise(resolve => setTimeout(resolve, 800));
    onProgress({ stage: 'processing', progress: 45, message: 'Parsing PDF pages and extracting text layout...' });
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    onProgress({ stage: 'embedding', progress: 75, message: 'Generating vector chunks & indexing in ChromaDB...' });
    
    // Wait for the backend response
    const response = await uploadPromise;
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to process document index');
    }
    
    const docMetadata = await response.json();
    
    onProgress({ stage: 'ready', progress: 100, message: 'Document successfully processed!' });
    await new Promise(resolve => setTimeout(resolve, 400));
    
    return docMetadata;
  },

  /**
   * Fetch list of indexed documents.
   * @returns {Promise<Array>} List of metadata documents
   */
  async getDocuments() {
    const response = await fetch(`${API_BASE_URL}/api/documents`);
    if (!response.ok) {
      throw new Error('Failed to retrieve documents catalog');
    }
    return response.json();
  },

  /**
   * Delete a document vector index and its source file.
   * @param {string} docId - ID of document to delete
   * @returns {Promise<boolean>} True if succeeded
   */
  async deleteDocument(docId) {
    const response = await fetch(`${API_BASE_URL}/api/documents/${docId}`, {
      method: 'DELETE'
    });
    if (!response.ok) {
      throw new Error('Failed to delete document search index');
    }
    return true;
  },

  /**
   * Send chat query to target document index.
   * @param {string} docId - Active document ID
   * @param {string} query - Chat query text
   * @param {Array} history - Previous messages list
   * @returns {Promise<object>} Cited answer and source references ({ answer, sources: [...] })
   */
  async sendMessage(docId, query, history = []) {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ docId, query, history })
    });
    
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to get answer from model');
    }
    
    return response.json();
  }
};

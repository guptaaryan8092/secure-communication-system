import api from './api'

/** File API service */
const fileService = {
  /** Upload a file (PDF or image) — multipart/form-data */
  uploadFile: (file, onUploadProgress) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/api/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    }).then(r => r.data)
  },

  /** Get a download URL for a file */
  getDownloadUrl: (id) => `http://localhost:8080/api/files/download/${id}`,

  /** List all uploaded files */
  getAllFiles: () => api.get('/api/files').then(r => r.data),
}

export default fileService

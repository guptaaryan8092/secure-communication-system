import { useState, useRef } from 'react'
import fileService from '../services/fileService'
import { formatFileSize } from '../utils/helpers'
import { Upload, X, FileText, Image, CheckCircle2, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

/**
 * FileUpload — drag-and-drop file uploader supporting PDF and images.
 */
export default function FileUpload({ onClose }) {
  const [dragging, setDragging]   = useState(false)
  const [file, setFile]           = useState(null)
  const [progress, setProgress]   = useState(0)
  const [status, setStatus]       = useState('idle') // idle | uploading | success | error
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) validateAndSet(dropped)
  }

  const validateAndSet = (f) => {
    const allowed = ['application/pdf', 'image/png', 'image/jpeg', 'image/gif', 'image/webp']
    if (!allowed.includes(f.type)) {
      toast.error('Only PDF and image files are allowed')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      toast.error('File too large (max 10MB)')
      return
    }
    setFile(f)
    setStatus('idle')
    setProgress(0)
  }

  const upload = async () => {
    if (!file) return
    setStatus('uploading')
    try {
      await fileService.uploadFile(file, (e) => {
        setProgress(Math.round((e.loaded * 100) / e.total))
      })
      setStatus('success')
      toast.success(`File "${file.name}" uploaded successfully`)
      setTimeout(() => onClose?.(), 1500)
    } catch {
      setStatus('error')
      toast.error('Upload failed')
    }
  }

  return (
    <div className="mil-card p-4 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <span className="section-header">
          <Upload className="w-3.5 h-3.5" />
          Secure File Transfer
        </span>
        <button onClick={onClose} className="text-mil-muted hover:text-mil-red transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current.click()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-200
          ${dragging ? 'border-mil-green bg-mil-green/10' : 'border-mil-border hover:border-mil-green/50'}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,image/*"
          className="hidden"
          onChange={e => e.target.files[0] && validateAndSet(e.target.files[0])}
        />
        <Upload className="w-8 h-8 text-mil-muted mx-auto mb-2" />
        <p className="font-mono text-sm text-mil-muted">
          {dragging ? 'Drop to upload' : 'Drag & drop or click to select'}
        </p>
        <p className="font-mono text-xs text-mil-muted mt-1">PDF, PNG, JPG, GIF — max 10MB</p>
      </div>

      {/* Selected file preview */}
      {file && (
        <div className="mt-3 p-3 bg-mil-dark rounded-lg border border-mil-border flex items-center gap-3">
          {file.type.startsWith('image/') ? (
            <Image className="w-8 h-8 text-mil-blue flex-shrink-0" />
          ) : (
            <FileText className="w-8 h-8 text-mil-red flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <p className="font-mono text-sm text-mil-text truncate">{file.name}</p>
            <p className="font-mono text-xs text-mil-muted">{formatFileSize(file.size)}</p>
          </div>
          {status === 'success' && <CheckCircle2 className="w-5 h-5 text-mil-green" />}
          {status === 'error'   && <AlertCircle  className="w-5 h-5 text-mil-red"   />}
        </div>
      )}

      {/* Upload progress bar */}
      {status === 'uploading' && (
        <div className="mt-3">
          <div className="h-1.5 bg-mil-border rounded-full overflow-hidden">
            <div
              className="h-full bg-mil-green rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-mono text-xs text-mil-muted mt-1 text-right">{progress}%</p>
        </div>
      )}

      {/* Upload button */}
      {file && status !== 'success' && (
        <button
          onClick={upload}
          disabled={status === 'uploading'}
          className="mil-btn-primary w-full mt-3"
        >
          {status === 'uploading' ? 'Transmitting...' : 'Transmit File'}
        </button>
      )}
    </div>
  )
}

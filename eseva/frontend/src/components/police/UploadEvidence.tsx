import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'
import type { Evidence } from '../../types'

interface Props {
  complaintId: number
}

export default function UploadEvidence({ complaintId }: Props) {
  const [file, setFile] = useState<File | null>(null)
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [evidence, setEvidence] = useState<Evidence[]>([])
  const [fetching, setFetching] = useState(true)

  const fetchEvidence = () => {
    setFetching(true)
    api.get(`/evidence/${complaintId}`)
      .then((r) => setEvidence(r.data))
      .catch(() => {})
      .finally(() => setFetching(false))
  }

  useEffect(() => { fetchEvidence() }, [complaintId])

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) { toast.error('Please select a file'); return }

    setLoading(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('complaint_id', String(complaintId))
    formData.append('description', description)

    try {
      await api.post('/evidence', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      toast.success('Evidence uploaded!')
      setFile(null)
      setDescription('')
      // reset file input
      const input = document.getElementById(`file-input-${complaintId}`) as HTMLInputElement
      if (input) input.value = ''
      fetchEvidence()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const isImage = (type: string) => type.startsWith('image/')
  const isPDF   = (type: string) => type === 'application/pdf'

  return (
    <div className="space-y-4">
      {/* Upload form */}
      <form onSubmit={handleUpload} className="space-y-3">
        <p className="text-sm font-bold text-gray-600">📎 Upload Evidence</p>

        <input
          id={`file-input-${complaintId}`}
          type="file"
          accept="image/*,video/*,.pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="block w-full text-sm text-gray-500
            file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0
            file:font-semibold file:bg-primary file:text-white
            hover:file:bg-opacity-90 file:cursor-pointer cursor-pointer"
        />

        {file && (
          <p className="text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
            📄 {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
          </p>
        )}

        <input
          className="input-field text-sm py-2"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          type="submit"
          className="btn-primary text-sm py-2 px-5"
          disabled={loading || !file}
        >
          {loading ? 'Uploading...' : '📤 Upload'}
        </button>
      </form>

      {/* Evidence list */}
      {fetching ? (
        <p className="text-xs text-gray-400">Loading evidence...</p>
      ) : evidence.length > 0 ? (
        <div className="space-y-2">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
            Existing Evidence ({evidence.length})
          </p>
          {evidence.map((ev) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
            >
              <span className="text-2xl">
                {isImage(ev.file_type) ? '🖼️' : isPDF(ev.file_type) ? '📄' : '🎬'}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-primary truncate">{ev.file_name}</p>
                {ev.description && (
                  <p className="text-xs text-gray-400 truncate">{ev.description}</p>
                )}
                <p className="text-xs text-gray-300">
                  by {ev.uploaded_by_name} · {new Date(ev.created_at).toLocaleDateString('en-IN')}
                </p>
              </div>
              <a
                href={`/uploads/${ev.file_path}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-info font-semibold hover:underline shrink-0"
              >
                View
              </a>
            </motion.div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-gray-400">No evidence uploaded yet.</p>
      )}
    </div>
  )
}

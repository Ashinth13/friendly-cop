import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'

const CATEGORIES = [
  { value: 'theft',          label: '🏴 Theft' },
  { value: 'assault',        label: '⚠️ Assault' },
  { value: 'fraud',          label: '💳 Fraud' },
  { value: 'missing_person', label: '🔍 Missing Person' },
  { value: 'cyber_crime',    label: '💻 Cyber Crime' },
  { value: 'other',          label: '📌 Other' },
]

interface Props {
  onSuccess: () => void
}

export default function FileComplaint({ onSuccess }: Props) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: 'other',
    location: '',
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      toast.error('Title and description are required')
      return
    }
    setLoading(true)
    try {
      await api.post('/complaints', form)
      toast.success('✅ Complaint filed successfully!')
      setForm({ title: '', description: '', category: 'other', location: '' })
      onSuccess()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Error filing complaint')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card"
    >
      <h2 className="section-title flex items-center gap-2">
        📋 File a Complaint
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">
            Title <span className="text-accent">*</span>
          </label>
          <input
            className="input-field"
            placeholder="Brief title of your complaint"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            maxLength={200}
            required
          />
        </div>

        <div>
          <label className="label">Category</label>
          <select
            className="input-field"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="label">Incident Location</label>
          <input
            className="input-field"
            placeholder="Street, area, landmark..."
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>

        <div>
          <label className="label">
            Description <span className="text-accent">*</span>
          </label>
          <textarea
            className="input-field resize-none"
            rows={5}
            placeholder="Describe the incident in detail — what happened, when, who was involved..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <p className="text-xs text-gray-400 mt-1 text-right">{form.description.length} chars</p>
        </div>

        <button
          type="submit"
          className="btn-primary w-full"
          disabled={loading}
        >
          {loading ? 'Submitting...' : '📋 Submit Complaint'}
        </button>
      </form>
    </motion.div>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'

export default function AnonymousTip() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    is_anonymous: true,
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim() || !form.description.trim()) {
      toast.error('Title and description are required')
      return
    }
    setLoading(true)
    try {
      await api.post('/tips', form)
      toast.success('Tip submitted successfully!')
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setForm({ title: '', description: '', category: '', location: '', is_anonymous: true })
      }, 4000)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to submit tip')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="card text-center py-12"
      >
        <p className="text-5xl mb-4">🕵️</p>
        <h3 className="text-xl font-bold text-primary">Tip Received!</h3>
        <p className="text-gray-500 mt-2 text-sm">
          {form.is_anonymous ? 'Your identity is protected.' : 'Thank you for the tip!'}
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
      <h2 className="section-title flex items-center gap-2 mb-1">
        🕵️ Submit a Tip
      </h2>
      <p className="text-sm text-gray-500 mb-6">
        Help keep the community safe. Anonymous tips are fully protected.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Title <span className="text-accent">*</span></label>
          <input
            className="input-field"
            placeholder="Subject of your tip"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">Category</label>
            <input
              className="input-field"
              placeholder="e.g. Drug activity, Theft..."
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Location</label>
            <input
              className="input-field"
              placeholder="Where is this happening?"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="label">Description <span className="text-accent">*</span></label>
          <textarea
            className="input-field resize-none"
            rows={5}
            placeholder="Share what you know in detail..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
        </div>

        {/* Anonymous toggle */}
        <div
          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            form.is_anonymous
              ? 'border-primary bg-primary bg-opacity-5'
              : 'border-gray-200'
          }`}
          onClick={() => setForm({ ...form, is_anonymous: !form.is_anonymous })}
        >
          <div
            className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
              form.is_anonymous ? 'bg-primary border-primary' : 'border-gray-300'
            }`}
          >
            {form.is_anonymous && <span className="text-white text-xs font-bold">✓</span>}
          </div>
          <div>
            <p className="font-semibold text-sm text-primary">Submit Anonymously</p>
            <p className="text-xs text-gray-400">Your identity will not be revealed</p>
          </div>
          <span className="ml-auto text-2xl">{form.is_anonymous ? '🕵️' : '👤'}</span>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? 'Submitting...' : '🕵️ Submit Tip'}
        </button>
      </form>
    </motion.div>
  )
}

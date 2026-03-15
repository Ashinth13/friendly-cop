import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'
import StatusBadge from '../shared/StatusBadge'
import LoadingSpinner from '../shared/LoadingSpinner'
import UploadEvidence from './UploadEvidence'
import type { Complaint } from '../../types'

const STATUS_OPTIONS = ['pending', 'investigating', 'resolved', 'closed']

export default function ComplaintDashboard() {
  const [complaints, setComplaints]   = useState<Complaint[]>([])
  const [loading, setLoading]         = useState(true)
  const [editId, setEditId]           = useState<number | null>(null)
  const [evidenceId, setEvidenceId]   = useState<number | null>(null)
  const [filterStatus, setFilter]     = useState('all')
  const [editForm, setEditForm]       = useState({ status: '', officer_notes: '' })

  const fetchComplaints = () => {
    setLoading(true)
    api.get('/complaints/all')
      .then((r) => setComplaints(r.data))
      .catch(() => toast.error('Failed to load complaints'))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchComplaints() }, [])

  const openEdit = (c: Complaint) => {
    setEditId(c.id)
    setEditForm({ status: c.status, officer_notes: c.officer_notes || '' })
  }

  const handleUpdate = async () => {
    if (!editId) return
    try {
      await api.put(`/complaints/${editId}`, editForm)
      toast.success('Complaint updated!')
      setEditId(null)
      fetchComplaints()
    } catch {
      toast.error('Update failed')
    }
  }

  const stats = {
    total:         complaints.length,
    pending:       complaints.filter((c) => c.status === 'pending').length,
    investigating: complaints.filter((c) => c.status === 'investigating').length,
    resolved:      complaints.filter((c) => c.status === 'resolved').length,
    closed:        complaints.filter((c) => c.status === 'closed').length,
  }

  const filtered = filterStatus === 'all'
    ? complaints
    : complaints.filter((c) => c.status === filterStatus)

  if (loading) return <div className="card"><LoadingSpinner text="Loading complaints..." /></div>

  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total',         value: stats.total,         bg: 'bg-primary',     text: 'text-white' },
          { label: 'Pending',       value: stats.pending,       bg: 'bg-yellow-50',   text: 'text-yellow-700' },
          { label: 'Investigating', value: stats.investigating, bg: 'bg-blue-50',     text: 'text-blue-700' },
          { label: 'Resolved',      value: stats.resolved,      bg: 'bg-green-50',    text: 'text-green-700' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`${s.bg} rounded-2xl p-5 cursor-pointer`}
            onClick={() => setFilter(s.label === 'Total' ? 'all' : s.label.toLowerCase())}
          >
            <p className={`text-3xl font-black ${s.text}`}>{s.value}</p>
            <p className={`text-sm font-semibold mt-1 ${s.text} opacity-70`}>{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter bar */}
      <div className="flex gap-2 flex-wrap">
        {['all', ...STATUS_OPTIONS].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-1.5 rounded-xl text-sm font-semibold capitalize transition-all ${
              filterStatus === s
                ? 'bg-primary text-white'
                : 'bg-white border border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {s === 'all' ? `All (${stats.total})` : s.replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Complaint list */}
      <div className="card">
        <h2 className="section-title">
          📋 Complaints
          {filterStatus !== 'all' && (
            <span className="ml-2 text-sm font-medium text-gray-400 capitalize">
              — {filterStatus}
            </span>
          )}
        </h2>

        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">📭</p>
            <p className="text-gray-400 font-medium">No complaints found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="border border-gray-100 rounded-xl overflow-hidden"
              >
                <div className="p-4">
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-mono">
                          #{c.id}
                        </span>
                        <h3 className="font-bold text-primary truncate">{c.title}</h3>
                      </div>
                      <p className="text-xs text-gray-400 mt-1 capitalize">
                        👤 {c.citizen_name}
                        {c.citizen_phone && ` · 📞 ${c.citizen_phone}`}
                        {` · ${c.category.replace(/_/g, ' ')}`}
                        {c.location && ` · 📍 ${c.location}`}
                      </p>
                    </div>
                    <StatusBadge status={c.status} />
                  </div>

                  <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">
                    {c.description}
                  </p>

                  {c.officer_notes && (
                    <div className="mt-2 bg-blue-50 rounded-lg px-3 py-2">
                      <p className="text-xs text-blue-600">
                        <span className="font-bold">Notes: </span>{c.officer_notes}
                      </p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-3">
                    <p className="text-xs text-gray-400">
                      {new Date(c.created_at).toLocaleDateString('en-IN', {
                        day: '2-digit', month: 'short', year: 'numeric'
                      })}
                      {c.officer_name && ` · Assigned: ${c.officer_name}`}
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEvidenceId(evidenceId === c.id ? null : c.id)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                          evidenceId === c.id
                            ? 'bg-primary text-white border-primary'
                            : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        📎 Evidence
                      </button>
                      <button
                        onClick={() => openEdit(c)}
                        className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
                      >
                        ✏️ Update
                      </button>
                    </div>
                  </div>
                </div>

                {/* Evidence panel */}
                <AnimatePresence>
                  {evidenceId === c.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-gray-100 bg-gray-50 px-4 py-4"
                    >
                      <UploadEvidence complaintId={c.id} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={() => setEditId(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-primary mb-5">
                ✏️ Update Complaint #{editId}
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="label">Status</label>
                  <select
                    className="input-field"
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                  >
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s} className="capitalize">
                        {s.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase())}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Officer Notes</label>
                  <textarea
                    className="input-field resize-none"
                    rows={4}
                    placeholder="Add investigation notes, updates, or remarks..."
                    value={editForm.officer_notes}
                    onChange={(e) => setEditForm({ ...editForm, officer_notes: e.target.value })}
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <button onClick={handleUpdate} className="btn-primary flex-1">
                    Save Changes
                  </button>
                  <button onClick={() => setEditId(null)} className="btn-outline flex-1">
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import api from '../../utils/api'
import StatusBadge from '../shared/StatusBadge'
import LoadingSpinner from '../shared/LoadingSpinner'
import type { Complaint } from '../../types'

interface Props {
  refresh: number
}

export default function ViewComplaints({ refresh }: Props) {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<number | null>(null)

  useEffect(() => {
    setLoading(true)
    api.get('/complaints/my')
      .then((r) => setComplaints(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [refresh])

  if (loading) return <div className="card"><LoadingSpinner text="Loading your complaints..." /></div>

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-title mb-0">📁 My Complaints</h2>
        <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
          {complaints.length}
        </span>
      </div>

      {complaints.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">📭</p>
          <p className="text-gray-400 font-medium">No complaints filed yet</p>
          <p className="text-gray-300 text-sm mt-1">Use the "File Complaint" tab to report an incident</p>
        </div>
      ) : (
        <div className="space-y-3">
          {complaints.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07 }}
              className="border border-gray-100 rounded-xl overflow-hidden hover:border-gray-200 transition-colors"
            >
              <button
                className="w-full text-left p-4"
                onClick={() => setExpanded(expanded === c.id ? null : c.id)}
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-primary truncate">{c.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5 capitalize">
                      {c.category.replace(/_/g, ' ')}
                      {c.location && ` • 📍 ${c.location}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <StatusBadge status={c.status} />
                    <span className="text-gray-300 text-sm">{expanded === c.id ? '▲' : '▼'}</span>
                  </div>
                </div>
              </button>

              {expanded === c.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-4 pb-4 border-t border-gray-50"
                >
                  <p className="text-sm text-gray-600 mt-3 leading-relaxed">{c.description}</p>

                  {c.officer_notes && (
                    <div className="mt-3 bg-blue-50 rounded-xl p-3 border border-blue-100">
                      <p className="text-xs font-bold text-blue-600 mb-1">👮 Officer Notes</p>
                      <p className="text-sm text-blue-700">{c.officer_notes}</p>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-3 text-xs text-gray-400">
                    <span>Filed {new Date(c.created_at).toLocaleDateString('en-IN')}</span>
                    {c.officer_name && <span>Assigned to {c.officer_name}</span>}
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

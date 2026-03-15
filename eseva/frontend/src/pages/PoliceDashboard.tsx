import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Navbar from '../components/shared/Navbar'
import ComplaintDashboard from '../components/police/ComplaintDashboard'
import StatusBadge from '../components/shared/StatusBadge'
import LoadingSpinner from '../components/shared/LoadingSpinner'
import api from '../utils/api'
import type { SOSAlert, Tip } from '../types'

type Tab = 'Complaints' | 'SOS Alerts' | 'Tips'

const TABS: { id: Tab; icon: string }[] = [
  { id: 'Complaints', icon: '📋' },
  { id: 'SOS Alerts', icon: '🚨' },
  { id: 'Tips',       icon: '🕵️' },
]

export default function PoliceDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('Complaints')
  const [sosAlerts, setSosAlerts] = useState<SOSAlert[]>([])
  const [tips, setTips]           = useState<Tip[]>([])
  const [loadingSOS, setLoadingSOS] = useState(false)
  const [loadingTips, setLoadingTips] = useState(false)

  const user = (() => {
    try { return JSON.parse(localStorage.getItem('eseva_user') || '{}') }
    catch { return {} }
  })()

  useEffect(() => {
    if (activeTab === 'SOS Alerts' && sosAlerts.length === 0) {
      setLoadingSOS(true)
      api.get('/sos/all')
        .then((r) => setSosAlerts(r.data))
        .catch(() => toast.error('Failed to load SOS alerts'))
        .finally(() => setLoadingSOS(false))
    }
    if (activeTab === 'Tips' && tips.length === 0) {
      setLoadingTips(true)
      api.get('/tips/all')
        .then((r) => setTips(r.data))
        .catch(() => toast.error('Failed to load tips'))
        .finally(() => setLoadingTips(false))
    }
  }, [activeTab])

  const respondSOS = async (id: number) => {
    try {
      await api.put(`/sos/${id}/respond`)
      toast.success('Marked as responded')
      setSosAlerts((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'responded' } : s))
      )
    } catch { toast.error('Failed to update') }
  }

  const resolveSOS = async (id: number) => {
    try {
      await api.put(`/sos/${id}/resolve`)
      toast.success('Marked as resolved')
      setSosAlerts((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'resolved' } : s))
      )
    } catch { toast.error('Failed to update') }
  }

  const updateTip = async (id: number, status: string) => {
    try {
      await api.put(`/tips/${id}`, { status })
      toast.success('Tip updated')
      setTips((prev) => prev.map((t) => (t.id === id ? { ...t, status: status as Tip['status'] } : t)))
    } catch { toast.error('Failed to update tip') }
  }

  const activeSOS = sosAlerts.filter((s) => s.status === 'active').length

  return (
    <div className="min-h-screen bg-surface">
      <Navbar role="officer" userName={user.name || 'Officer'} />

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-black text-primary">
            Officer Dashboard 👮
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Manage complaints, respond to SOS alerts, and review tips
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all relative ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.id}</span>
              {/* SOS badge */}
              {tab.id === 'SOS Alerts' && activeSOS > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {activeSOS}
                </span>
              )}
            </motion.button>
          ))}
        </div>

        {/* Complaints tab */}
        {activeTab === 'Complaints' && <ComplaintDashboard />}

        {/* SOS Alerts tab */}
        {activeTab === 'SOS Alerts' && (
          <div className="card">
            <h2 className="section-title">🚨 SOS Alerts</h2>

            {loadingSOS ? (
              <LoadingSpinner text="Loading SOS alerts..." />
            ) : sosAlerts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-3">✅</p>
                <p className="text-gray-400 font-medium">No SOS alerts</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sosAlerts.map((s, i) => (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className={`border rounded-xl p-4 ${
                      s.status === 'active'
                        ? 'border-red-200 bg-red-50'
                        : 'border-gray-100'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          {s.status === 'active' && (
                            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse-slow inline-block" />
                          )}
                          <p className="font-bold text-primary">{s.citizen_name}</p>
                        </div>
                        {s.citizen_phone && (
                          <p className="text-sm text-gray-500 mt-0.5">📞 {s.citizen_phone}</p>
                        )}
                        <p className="text-sm text-gray-600 mt-1">{s.message}</p>
                        {s.latitude && s.longitude && (
                          <a
                            href={`https://maps.google.com/?q=${s.latitude},${s.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-info font-semibold hover:underline mt-1 inline-block"
                          >
                            📍 View on Maps ({Number(s.latitude).toFixed(4)}, {Number(s.longitude).toFixed(4)})
                          </a>
                        )}
                        <p className="text-xs text-gray-400 mt-2">
                          {new Date(s.created_at).toLocaleString('en-IN')}
                          {s.responder_name && ` · Responded by ${s.responder_name}`}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <StatusBadge status={s.status} />
                        {s.status === 'active' && (
                          <button
                            onClick={() => respondSOS(s.id)}
                            className="text-xs bg-info text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
                          >
                            Respond
                          </button>
                        )}
                        {s.status === 'responded' && (
                          <button
                            onClick={() => resolveSOS(s.id)}
                            className="text-xs bg-success text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all"
                          >
                            Resolve
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tips tab */}
        {activeTab === 'Tips' && (
          <div className="card">
            <h2 className="section-title">🕵️ Anonymous Tips</h2>

            {loadingTips ? (
              <LoadingSpinner text="Loading tips..." />
            ) : tips.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-4xl mb-3">💬</p>
                <p className="text-gray-400 font-medium">No tips submitted yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {tips.map((t, i) => (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="border border-gray-100 rounded-xl p-4"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <div className="flex-1">
                        <h3 className="font-bold text-primary">{t.title}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {t.category || 'Uncategorized'}
                          {t.location && ` · 📍 ${t.location}`}
                        </p>
                        <p className="text-sm text-gray-600 mt-2 leading-relaxed">{t.description}</p>
                        <p className="text-xs text-gray-400 mt-2">
                          {t.is_anonymous ? '🕵️ Anonymous' : `👤 ${t.submitter_name || 'Unknown'}`}
                          {' · '}
                          {new Date(t.created_at).toLocaleDateString('en-IN')}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <StatusBadge status={t.status} />
                        <select
                          className="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-600 bg-white focus:outline-none focus:ring-1 focus:ring-primary"
                          value={t.status}
                          onChange={(e) => updateTip(t.id, e.target.value)}
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="acted_upon">Acted Upon</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

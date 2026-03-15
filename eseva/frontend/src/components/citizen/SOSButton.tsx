import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import api from '../../utils/api'

export default function SOSButton() {
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [alertId, setAlertId] = useState<number | null>(null)

  const getLocation = (): Promise<{ lat: number | null; lng: number | null }> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) return resolve({ lat: null, lng: null })
      navigator.geolocation.getCurrentPosition(
        (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => resolve({ lat: null, lng: null }),
        { timeout: 6000 }
      )
    })
  }

  const sendSOS = async () => {
    if (sending || sent) return
    setSending(true)
    try {
      const { lat, lng } = await getLocation()
      const { data } = await api.post('/sos', {
        latitude: lat,
        longitude: lng,
        message: 'Emergency SOS Alert! Immediate assistance required.',
      })
      setAlertId(data.id)
      setSent(true)
      toast.success('🚨 SOS Alert sent to authorities!', { duration: 6000 })
      // Auto-reset after 30s
      setTimeout(() => { setSent(false); setAlertId(null) }, 30000)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to send SOS. Try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card text-center">
      <h2 className="section-title mb-1">🚨 Emergency SOS</h2>
      <p className="text-gray-500 text-sm mb-8">
        Tap the button if you are in immediate danger. Your location will be shared.
      </p>

      {/* SOS Button */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          {/* Outer rings */}
          {!sent && !sending && (
            <>
              <motion.div
                className="absolute inset-0 rounded-full bg-accent"
                animate={{ scale: [1, 1.5, 1.5], opacity: [0.4, 0, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
                style={{ margin: '-20px' }}
              />
              <motion.div
                className="absolute inset-0 rounded-full bg-accent"
                animate={{ scale: [1, 1.3, 1.3], opacity: [0.3, 0, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
                style={{ margin: '-20px' }}
              />
            </>
          )}

          <motion.button
            onClick={sendSOS}
            whileHover={!sent && !sending ? { scale: 1.05 } : {}}
            whileTap={!sent && !sending ? { scale: 0.95 } : {}}
            disabled={sending}
            className={`relative w-48 h-48 rounded-full text-white font-black text-2xl shadow-2xl
              transition-colors duration-500 cursor-pointer disabled:cursor-not-allowed
              ${sent ? 'bg-success' : 'bg-accent'}`}
            style={{
              boxShadow: sent
                ? '0 0 60px rgba(42,157,143,0.4)'
                : '0 0 60px rgba(230,57,70,0.4)',
            }}
          >
            <AnimatePresence mode="wait">
              {sending ? (
                <motion.div
                  key="sending"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm font-bold mt-2">Sending...</span>
                </motion.div>
              ) : sent ? (
                <motion.div
                  key="sent"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-4xl">✅</span>
                  <span className="text-base font-bold mt-1">SENT</span>
                </motion.div>
              ) : (
                <motion.div
                  key="sos"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center"
                >
                  <span className="text-5xl font-black tracking-tight">SOS</span>
                  <span className="text-xs font-medium mt-1 opacity-80">TAP FOR HELP</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Status message */}
      <AnimatePresence>
        {sent && alertId && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4 text-left"
          >
            <p className="font-bold text-green-700">🟢 Alert #{alertId} dispatched</p>
            <p className="text-sm text-green-600 mt-1">Authorities have been notified. Stay calm and stay safe.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-4 mt-2">
        {[
          { icon: '📍', label: 'GPS Location', desc: 'Auto-shared' },
          { icon: '⚡', label: 'Instant Alert', desc: 'Real-time' },
          { icon: '🔒', label: 'Secure', desc: 'Encrypted' },
        ].map((f) => (
          <div key={f.label} className="text-center">
            <p className="text-2xl mb-1">{f.icon}</p>
            <p className="text-xs font-semibold text-primary">{f.label}</p>
            <p className="text-xs text-gray-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

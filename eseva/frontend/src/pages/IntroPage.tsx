import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const letters = ['E', 'S', 'E', 'V', 'A']

export default function IntroPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center relative overflow-hidden select-none">

      {/* Decorative blobs */}
      <motion.div
        className="absolute rounded-full bg-white opacity-5"
        style={{ width: 500, height: 500, top: '-120px', right: '-120px' }}
        animate={{ scale: [1, 1.15, 1], rotate: [0, 60, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-accent opacity-10"
        style={{ width: 350, height: 350, bottom: '-80px', left: '-80px' }}
        animate={{ scale: [1.1, 1, 1.1], rotate: [0, -45, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full bg-white opacity-5"
        style={{ width: 200, height: 200, top: '40%', left: '10%' }}
        animate={{ y: [-20, 20, -20] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Shield */}
      <motion.div
        initial={{ opacity: 0, scale: 0.3, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 150 }}
        className="text-8xl mb-6 drop-shadow-2xl"
      >
        🛡️
      </motion.div>

      {/* ESEVA Letters */}
      <div className="flex gap-2 mb-3">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 60, rotateX: -90 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: 0.4 + i * 0.1,
              type: 'spring',
              stiffness: 180,
              damping: 12,
            }}
            className="text-6xl md:text-8xl font-black text-white tracking-widest"
          >
            {letter}
          </motion.span>
        ))}
      </div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        className="text-gray-400 text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-2"
      >
        Cop Friendly App
      </motion.p>

      {/* Animated divider */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 100 }}
        transition={{ delay: 1.0, duration: 0.8, ease: 'easeOut' }}
        className="h-0.5 bg-accent rounded-full my-8"
      />

      {/* Feature pills */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="flex gap-3 mb-10 flex-wrap justify-center"
      >
        {['🚨 SOS Alerts', '📋 Complaints', '🕵️ Anonymous Tips'].map((f, i) => (
          <span
            key={i}
            className="bg-white bg-opacity-10 text-white text-xs px-4 py-1.5 rounded-full font-medium border border-white border-opacity-20"
          >
            {f}
          </span>
        ))}
      </motion.div>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, type: 'spring', stiffness: 120 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <button
          onClick={() => navigate('/register')}
          className="px-10 py-4 bg-accent text-white rounded-2xl font-bold text-lg
                     hover:bg-opacity-90 transition-all active:scale-95 shadow-lg shadow-accent/30"
        >
          Get Started
        </button>
        <button
          onClick={() => navigate('/login')}
          className="px-10 py-4 border-2 border-white border-opacity-50 text-white rounded-2xl
                     font-bold text-lg hover:bg-white hover:text-primary transition-all"
        >
          Sign In
        </button>
      </motion.div>

      {/* Bottom tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.0 }}
        className="absolute bottom-8 text-gray-600 text-xs tracking-widest uppercase"
      >
        Secure · Transparent · Responsive
      </motion.p>
    </div>
  )
}

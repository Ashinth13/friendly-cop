import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

interface NavbarProps {
  role: 'citizen' | 'officer'
  userName: string
}

export default function Navbar({ role, userName }: NavbarProps) {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('eseva_token')
    localStorage.removeItem('eseva_user')
    navigate('/')
  }

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className="bg-primary text-white px-6 py-4 flex justify-between items-center shadow-lg sticky top-0 z-50"
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">🛡️</span>
        <div className="flex items-center gap-3">
          <span className="text-xl font-black tracking-widest">ESEVA</span>
          <span
            className={`text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wide ${
              role === 'officer'
                ? 'bg-info text-white'
                : 'bg-success text-white'
            }`}
          >
            {role === 'officer' ? '👮 Officer' : '👤 Citizen'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-300 hidden sm:block">
          Hello, <strong className="text-white">{userName}</strong>
        </span>
        <button
          onClick={logout}
          className="text-sm border border-gray-500 px-4 py-1.5 rounded-xl hover:bg-white hover:text-primary transition-all font-medium"
        >
          Logout
        </button>
      </div>
    </motion.nav>
  )
}

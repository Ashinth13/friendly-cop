import { useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from '../components/shared/Navbar'
import FileComplaint from '../components/citizen/FileComplaint'
import ViewComplaints from '../components/citizen/ViewComplaints'
import SOSButton from '../components/citizen/SOSButton'
import AnonymousTip from '../components/citizen/AnonymousTip'

type Tab = 'SOS' | 'File Complaint' | 'My Complaints' | 'Submit Tip'

const TABS: { id: Tab; icon: string; label: string }[] = [
  { id: 'SOS',           icon: '🚨', label: 'SOS' },
  { id: 'File Complaint',icon: '📋', label: 'File Complaint' },
  { id: 'My Complaints', icon: '📁', label: 'My Complaints' },
  { id: 'Submit Tip',    icon: '🕵️', label: 'Submit Tip' },
]

export default function CitizenDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('SOS')
  const [refresh, setRefresh] = useState(0)

  const user = (() => {
    try { return JSON.parse(localStorage.getItem('eseva_user') || '{}') }
    catch { return {} }
  })()

  return (
    <div className="min-h-screen bg-surface">
      <Navbar role="citizen" userName={user.name || 'User'} />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl md:text-3xl font-black text-primary">
            Hello, {user.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            How can we help you today? Choose an option below.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {TABS.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'SOS' && <SOSButton />}
          {activeTab === 'File Complaint' && (
            <FileComplaint onSuccess={() => { setRefresh((r) => r + 1); setActiveTab('My Complaints') }} />
          )}
          {activeTab === 'My Complaints' && <ViewComplaints refresh={refresh} />}
          {activeTab === 'Submit Tip' && <AnonymousTip />}
        </div>
      </div>
    </div>
  )
}

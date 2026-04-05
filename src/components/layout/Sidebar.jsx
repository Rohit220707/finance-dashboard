import { useApp } from '../../context/AppContext'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, ArrowLeftRight, Lightbulb, Moon, Sun,
  TrendingUp, Shield, Eye, ChevronDown, RotateCcw, Menu, X
} from 'lucide-react'
import { useState } from 'react'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'insights', label: 'Insights', icon: Lightbulb },
]

export default function Sidebar({ mobileOpen, setMobileOpen }) {
  const { activePage, setActivePage, darkMode, setDarkMode, role, setRole, resetTransactions } = useApp()
  const [roleOpen, setRoleOpen] = useState(false)

  const handleNav = (id) => {
    setActivePage(id)
    setMobileOpen(false)
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-7 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center">
            <TrendingUp size={16} className="text-white" />
          </div>
          <span className="font-display font-700 text-lg tracking-tight text-white">FinanceOS</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <div className="label px-3 mb-3">Navigation</div>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleNav(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
              ${activePage === id
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : 'text-white/50 hover:text-white hover:bg-white/[0.05]'
              }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>

      {/* Bottom controls */}
      <div className="px-3 py-4 border-t border-white/[0.06] space-y-2">
        {/* Role switcher */}
        <div className="relative">
          <button
            onClick={() => setRoleOpen(v => !v)}
            className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.07] transition-all text-sm"
          >
            <div className="flex items-center gap-2">
              {role === 'admin' ? <Shield size={15} className="text-emerald-400" /> : <Eye size={15} className="text-blue-400" />}
              <span className="text-white/80">{role === 'admin' ? 'Admin' : 'Viewer'}</span>
            </div>
            <ChevronDown size={14} className={`text-white/40 transition-transform ${roleOpen ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence>
            {roleOpen && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute bottom-full left-0 right-0 mb-1 card p-1 z-50"
              >
                {['admin', 'viewer'].map(r => (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setRoleOpen(false) }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all
                      ${role === r ? 'bg-emerald-500/15 text-emerald-400' : 'text-white/60 hover:text-white hover:bg-white/[0.05]'}`}
                  >
                    {r === 'admin' ? <Shield size={14} /> : <Eye size={14} />}
                    {r === 'admin' ? 'Admin' : 'Viewer'}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Dark mode + reset */}
        <div className="flex gap-2">
          <button
            onClick={() => setDarkMode(v => !v)}
            className="flex-1 btn-ghost justify-center rounded-xl border border-white/[0.07] py-2"
            title="Toggle theme"
          >
            {darkMode ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} className="text-blue-400" />}
          </button>
          <button
            onClick={resetTransactions}
            className="flex-1 btn-ghost justify-center rounded-xl border border-white/[0.07] py-2 text-white/30 hover:text-orange-400"
            title="Reset data"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 min-h-screen bg-surface-850/80 border-r border-white/[0.06] backdrop-blur-xl sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/60 z-40 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-60 bg-surface-900 border-r border-white/[0.06] z-50 flex flex-col"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 btn-ghost p-1.5 rounded-lg"
              >
                <X size={16} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

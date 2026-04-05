import { useApp } from '../../context/AppContext'
import { Menu, Bell, Shield, Eye } from 'lucide-react'

const PAGE_TITLES = {
  dashboard: { title: 'Dashboard', sub: 'Your financial overview' },
  transactions: { title: 'Transactions', sub: 'Track your money flow' },
  insights: { title: 'Insights', sub: 'Spending intelligence' },
}

export default function Header({ onMenuClick }) {
  const { activePage, role } = useApp()
  const { title, sub } = PAGE_TITLES[activePage] || PAGE_TITLES.dashboard

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/[0.05] bg-surface-900/50 backdrop-blur-xl sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden btn-ghost p-2 rounded-xl"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="font-display font-semibold text-xl text-white leading-tight">{title}</h1>
          <p className="text-white/40 text-xs mt-0.5">{sub}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Role badge */}
        <div className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border
          ${role === 'admin'
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}
        >
          {role === 'admin' ? <Shield size={12} /> : <Eye size={12} />}
          {role === 'admin' ? 'Admin' : 'Viewer'}
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-semibold">
          {role === 'admin' ? 'A' : 'V'}
        </div>
      </div>
    </header>
  )
}

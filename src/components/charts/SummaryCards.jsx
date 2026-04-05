import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Wallet, PercentCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatCurrency } from '../../utils/format'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } }
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 200 } }
}

const CARDS = [
  {
    key: 'balance',
    label: 'Total Balance',
    icon: Wallet,
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
    borderColor: 'border-emerald-500/20',
    textColor: 'text-emerald-400',
    format: (stats) => formatCurrency(stats.balance),
    sub: (stats) => `${stats.savingsRate}% savings rate`,
    trend: (stats) => stats.balance >= 0 ? 'positive' : 'negative',
  },
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    iconBg: 'bg-blue-500/15',
    iconColor: 'text-blue-400',
    borderColor: 'border-blue-500/20',
    textColor: 'text-white',
    format: (stats) => formatCurrency(stats.totalIncome),
    sub: () => 'All time earnings',
    trend: () => 'positive',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    iconBg: 'bg-red-500/15',
    iconColor: 'text-red-400',
    borderColor: 'border-red-500/20',
    textColor: 'text-white',
    format: (stats) => formatCurrency(stats.totalExpenses),
    sub: (stats) => {
      const pct = stats.totalIncome > 0
        ? ((stats.totalExpenses / stats.totalIncome) * 100).toFixed(0)
        : 0
      return `${pct}% of income`
    },
    trend: () => 'negative',
  },
  {
    key: 'savings',
    label: 'Savings Rate',
    icon: PercentCircle,
    iconBg: 'bg-purple-500/15',
    iconColor: 'text-purple-400',
    borderColor: 'border-purple-500/20',
    textColor: 'text-white',
    format: (stats) => `${stats.savingsRate}%`,
    sub: () => 'Healthy is ≥ 20%',
    trend: (stats) => parseFloat(stats.savingsRate) >= 20 ? 'positive' : 'neutral',
  }
]

export default function SummaryCards() {
  const { stats } = useApp()

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
    >
      {CARDS.map((card) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.key}
            variants={item}
            className={`card card-hover p-5 border ${card.borderColor}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${card.iconBg} flex items-center justify-center`}>
                <Icon size={18} className={card.iconColor} />
              </div>
              <span className="label">{card.label}</span>
            </div>
            <div className={`font-display text-2xl font-semibold ${card.textColor} mb-1`}>
              {card.format(stats)}
            </div>
            <div className="text-white/40 text-xs">{card.sub(stats)}</div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}

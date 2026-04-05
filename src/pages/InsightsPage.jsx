import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { getCategoryBreakdown, getMonthlyTrend, CATEGORIES } from '../data/transactions'
import { formatCurrency } from '../utils/format'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ReferenceLine
} from 'recharts'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Zap, Target } from 'lucide-react'

const BarTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="card p-3 text-xs shadow-xl border border-white/10">
      <div className="text-white/60 mb-2">{label}</div>
      {payload.map(p => (
        <div key={p.name} className="flex items-center gap-3 mb-1">
          <span style={{ color: p.fill }} className="capitalize">{p.name}</span>
          <span className="font-mono text-white">{formatCurrency(p.value, true)}</span>
        </div>
      ))}
    </div>
  )
}

function InsightCard({ icon: Icon, label, value, sub, color = 'emerald', delay = 0 }) {
  const colors = {
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    red: 'bg-red-500/15 text-red-400 border-red-500/20',
    blue: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    purple: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: 'spring', damping: 20 }}
      className={`card p-4 border ${colors[color]}`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 bg-current/10`}>
          <Icon size={16} className={colors[color].split(' ')[1]} />
        </div>
        <div>
          <div className="label mb-1">{label}</div>
          <div className="text-white font-display font-semibold text-lg leading-tight">{value}</div>
          {sub && <div className="text-white/40 text-xs mt-0.5">{sub}</div>}
        </div>
      </div>
    </motion.div>
  )
}

export default function InsightsPage() {
  const { transactions } = useApp()
  const breakdown = getCategoryBreakdown(transactions)
  const monthly = getMonthlyTrend(transactions)

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
  const topCategory = breakdown[0]

  // Monthly average expenses
  const monthCount = monthly.length || 1
  const avgMonthlyExpense = totalExpenses / monthCount
  const avgMonthlyIncome = totalIncome / monthCount

  // Savings rate
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100) : 0
  const isHealthySavings = savingsRate >= 20

  // Expense ratio per category (total)
  const topCategories = breakdown.slice(0, 5)

  return (
    <div className="space-y-6">
      {/* Key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <InsightCard
          icon={topCategory?.category ? Zap : AlertTriangle}
          label="Top Spending Category"
          value={topCategory?.name || 'N/A'}
          sub={topCategory ? `${formatCurrency(topCategory.value)} total` : 'No expenses recorded'}
          color={topCategory ? 'amber' : 'red'}
          delay={0.05}
        />
        <InsightCard
          icon={TrendingDown}
          label="Avg Monthly Expenses"
          value={formatCurrency(avgMonthlyExpense)}
          sub={`Over ${monthCount} month${monthCount > 1 ? 's' : ''}`}
          color="red"
          delay={0.1}
        />
        <InsightCard
          icon={isHealthySavings ? CheckCircle : AlertTriangle}
          label="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          sub={isHealthySavings ? 'Excellent! Above 20% target' : 'Below 20% recommended rate'}
          color={isHealthySavings ? 'emerald' : 'amber'}
          delay={0.15}
        />
        <InsightCard
          icon={TrendingUp}
          label="Total Income"
          value={formatCurrency(totalIncome)}
          sub={`~${formatCurrency(avgMonthlyIncome)} monthly avg`}
          color="emerald"
          delay={0.2}
        />
        <InsightCard
          icon={TrendingDown}
          label="Total Expenses"
          value={formatCurrency(totalExpenses)}
          sub={`${((totalExpenses / totalIncome) * 100).toFixed(0)}% of total income`}
          color="red"
          delay={0.25}
        />
        <InsightCard
          icon={Target}
          label="Net Savings"
          value={formatCurrency(totalIncome - totalExpenses)}
          sub="Total balance retained"
          color={totalIncome - totalExpenses >= 0 ? 'blue' : 'red'}
          delay={0.3}
        />
      </div>

      {/* Monthly comparison bar chart */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, type: 'spring', damping: 20 }}
        className="card p-5"
      >
        <div className="mb-5">
          <h2 className="font-display font-semibold text-white">Income vs Expenses — Monthly</h2>
          <p className="text-white/40 text-xs mt-0.5">Side-by-side comparison per month</p>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={monthly} barGap={4} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<BarTooltip />} />
            <Bar dataKey="income" name="income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={28} />
            <Bar dataKey="expense" name="expense" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top spending categories breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, type: 'spring', damping: 20 }}
        className="card p-5"
      >
        <div className="mb-5">
          <h2 className="font-display font-semibold text-white">Top Spending Categories</h2>
          <p className="text-white/40 text-xs mt-0.5">Where most of your money goes</p>
        </div>
        {topCategories.length === 0 ? (
          <div className="text-white/30 text-sm py-8 text-center">No expense data</div>
        ) : (
          <div className="space-y-3">
            {topCategories.map((cat, i) => {
              const pct = totalExpenses > 0 ? (cat.value / totalExpenses * 100) : 0
              return (
                <motion.div
                  key={cat.category}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span className="text-white/70 text-sm">{cat.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-white/60">{formatCurrency(cat.value)}</span>
                      <span className="text-white/30 text-xs w-8 text-right">{pct.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.5 + i * 0.06, duration: 0.8, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}

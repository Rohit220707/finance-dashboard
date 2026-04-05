import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../../context/AppContext'
import { getCategoryBreakdown } from '../../data/transactions'
import { formatCurrency } from '../../utils/format'
import { motion } from 'framer-motion'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="card p-3 text-xs border border-white/10 shadow-xl">
      <div className="flex items-center gap-2 mb-1">
        <span className="w-2 h-2 rounded-full inline-block" style={{ backgroundColor: d.color }} />
        <span className="text-white font-medium">{d.name}</span>
      </div>
      <div className="font-mono text-white/60">{formatCurrency(d.value)}</div>
    </div>
  )
}

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={10} fontWeight={500}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function SpendingChart() {
  const { transactions } = useApp()
  const data = getCategoryBreakdown(transactions)
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, type: 'spring', damping: 20 }}
      className="card p-5"
    >
      <div className="mb-4">
        <h2 className="font-display font-semibold text-white">Spending Breakdown</h2>
        <p className="text-white/40 text-xs mt-0.5">By category</p>
      </div>

      {data.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-white/30 text-sm">No expenses found</div>
      ) : (
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-shrink-0">
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  labelLine={false}
                  label={renderCustomLabel}
                >
                  {data.map((entry, i) => (
                    <Cell key={i} fill={entry.color} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-2 w-full">
            {data.slice(0, 6).map((d) => (
              <div key={d.category} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <span className="text-white/60 text-xs flex-1 truncate">{d.name}</span>
                <span className="font-mono text-xs text-white/80 font-medium">{formatCurrency(d.value, true)}</span>
                <span className="text-white/30 text-xs w-8 text-right">
                  {total > 0 ? `${((d.value / total) * 100).toFixed(0)}%` : '—'}
                </span>
              </div>
            ))}
            {data.length > 6 && (
              <div className="text-white/30 text-xs pt-1">+{data.length - 6} more categories</div>
            )}
          </div>
        </div>
      )}
    </motion.div>
  )
}

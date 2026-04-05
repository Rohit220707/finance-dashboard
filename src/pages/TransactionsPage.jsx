import TransactionTable from '../components/transactions/TransactionTable'
import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { formatCurrency } from '../utils/format'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function TransactionsPage() {
  const { filteredTransactions } = useApp()
  
  const income = filteredTransactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
  const expenses = filteredTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)

  return (
    <div className="space-y-4">
      {/* Quick stats for filtered set */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-3 gap-4"
      >
        <div className="card p-4">
          <div className="label mb-1">Showing</div>
          <div className="text-white font-display font-semibold text-xl">{filteredTransactions.length}</div>
          <div className="text-white/30 text-xs">transactions</div>
        </div>
        <div className="card p-4 border-emerald-500/20">
          <div className="label mb-1">Income</div>
          <div className="text-emerald-400 font-display font-semibold text-xl">{formatCurrency(income, true)}</div>
          <div className="text-white/30 text-xs flex items-center gap-1"><ArrowUpRight size={10} /> filtered</div>
        </div>
        <div className="card p-4 border-red-500/20">
          <div className="label mb-1">Expenses</div>
          <div className="text-red-400 font-display font-semibold text-xl">{formatCurrency(expenses, true)}</div>
          <div className="text-white/30 text-xs flex items-center gap-1"><ArrowDownRight size={10} /> filtered</div>
        </div>
      </motion.div>

      <TransactionTable />
    </div>
  )
}

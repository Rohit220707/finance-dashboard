import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, SortAsc, SortDesc, Plus,
  Edit2, Trash2, TrendingUp, TrendingDown, ChevronUp, ChevronDown
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/transactions'
import { formatCurrency, formatDate } from '../../utils/format'
import TransactionModal from './TransactionModal'

export default function TransactionTable({ compact = false }) {
  const { filteredTransactions, filters, setFilters, deleteTransaction, isAdmin } = useApp()
  const [modalOpen, setModalOpen] = useState(false)
  const [editTx, setEditTx] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const displayTxs = compact ? filteredTransactions.slice(0, 5) : filteredTransactions

  const toggleSort = (key) => {
    if (filters.sortBy === key) {
      setFilters(f => ({ ...f, sortDir: f.sortDir === 'desc' ? 'asc' : 'desc' }))
    } else {
      setFilters(f => ({ ...f, sortBy: key, sortDir: 'desc' }))
    }
  }

  const SortIcon = ({ field }) => {
    if (filters.sortBy !== field) return <ChevronUp size={12} className="text-white/20" />
    return filters.sortDir === 'desc'
      ? <ChevronDown size={12} className="text-emerald-400" />
      : <ChevronUp size={12} className="text-emerald-400" />
  }

  const handleEdit = (tx) => { setEditTx(tx); setModalOpen(true) }
  const handleAdd = () => { setEditTx(null); setModalOpen(true) }

  const confirmDelete = (id) => {
    deleteTransaction(id)
    setDeleteConfirm(null)
  }

  return (
    <div className="card">
      {/* Controls */}
      {!compact && (
        <div className="p-4 border-b border-white/[0.06] flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              className="input pl-9"
              placeholder="Search transactions..."
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            />
          </div>

          {/* Type filter */}
          <div className="flex gap-1 bg-white/[0.04] rounded-xl p-1">
            {['all', 'income', 'expense'].map(t => (
              <button
                key={t}
                onClick={() => setFilters(f => ({ ...f, type: t }))}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize
                  ${filters.type === t
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'text-white/40 hover:text-white'}`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Add button - admin only */}
          {isAdmin && (
            <button onClick={handleAdd} className="btn-primary whitespace-nowrap">
              <Plus size={15} />
              Add
            </button>
          )}
        </div>
      )}

      {/* Header for compact */}
      {compact && (
        <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
          <div>
            <h2 className="font-display font-semibold text-white">Recent Transactions</h2>
            <p className="text-white/40 text-xs mt-0.5">Latest activity</p>
          </div>
          {isAdmin && (
            <button onClick={handleAdd} className="btn-primary">
              <Plus size={14} />
              Add
            </button>
          )}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        {displayTxs.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-white/30">
            <Search size={32} className="mb-3 opacity-50" />
            <p className="text-sm font-medium">No transactions found</p>
            <p className="text-xs mt-1 text-white/20">Try adjusting your search or filters</p>
          </div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                <th
                  className="text-left px-4 py-3 label cursor-pointer hover:text-white/60 transition-colors select-none"
                  onClick={() => toggleSort('date')}
                >
                  <span className="flex items-center gap-1">Date <SortIcon field="date" /></span>
                </th>
                <th className="text-left px-4 py-3 label">Description</th>
                <th className="text-left px-4 py-3 label hidden md:table-cell">Category</th>
                <th
                  className="text-right px-4 py-3 label cursor-pointer hover:text-white/60 transition-colors select-none"
                  onClick={() => toggleSort('amount')}
                >
                  <span className="flex items-center justify-end gap-1">Amount <SortIcon field="amount" /></span>
                </th>
                {!compact && isAdmin && <th className="px-4 py-3 label w-20"></th>}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {displayTxs.map((tx, i) => {
                  const cat = CATEGORIES[tx.category]
                  return (
                    <motion.tr
                      key={tx.id}
                      layout
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ delay: i * 0.02 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.025] transition-colors group"
                    >
                      <td className="px-4 py-3 text-white/50 text-xs font-mono whitespace-nowrap">
                        {formatDate(tx.date)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${tx.type === 'income' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                          <span className="text-white/80 text-sm truncate max-w-[180px]">{tx.description}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span
                          className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border"
                          style={{
                            backgroundColor: `${cat?.color}18`,
                            color: cat?.color,
                            borderColor: `${cat?.color}30`,
                          }}
                        >
                          {cat?.label || tx.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className={`font-mono text-sm font-medium ${tx.type === 'income' ? 'text-emerald-400' : 'text-red-400'}`}>
                          {tx.type === 'income' ? '+' : '−'}{formatCurrency(tx.amount)}
                        </span>
                      </td>
                      {!compact && isAdmin && (
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => handleEdit(tx)}
                              className="btn-ghost p-1.5 rounded-lg text-white/40 hover:text-white"
                            >
                              <Edit2 size={13} />
                            </button>
                            {deleteConfirm === tx.id ? (
                              <button
                                onClick={() => confirmDelete(tx.id)}
                                className="btn-ghost p-1.5 rounded-lg text-red-400 hover:text-red-300 text-xs"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                onClick={() => setDeleteConfirm(tx.id)}
                                className="btn-ghost p-1.5 rounded-lg text-white/40 hover:text-red-400"
                              >
                                <Trash2 size={13} />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </motion.tr>
                  )
                })}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>

      {compact && filteredTransactions.length > 5 && (
        <div className="p-3 text-center border-t border-white/[0.05]">
          <span className="text-white/30 text-xs">+{filteredTransactions.length - 5} more transactions</span>
        </div>
      )}

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editTx={editTx}
      />
    </div>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, PlusCircle, Save } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/transactions'

const EMPTY = {
  date: new Date().toISOString().slice(0, 10),
  description: '',
  amount: '',
  category: 'food',
  type: 'expense',
}

export default function TransactionModal({ isOpen, onClose, editTx }) {
  const { addTransaction, updateTransaction } = useApp()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editTx) setForm({ ...editTx, amount: String(editTx.amount) })
    else setForm(EMPTY)
    setErrors({})
  }, [editTx, isOpen])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const validate = () => {
    const e = {}
    if (!form.description.trim()) e.description = 'Required'
    if (!form.amount || isNaN(form.amount) || parseFloat(form.amount) <= 0) e.amount = 'Must be > 0'
    if (!form.date) e.date = 'Required'
    return e
  }

  const handleSubmit = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    if (editTx) updateTransaction(editTx.id, form)
    else addTransaction(form)
    onClose()
  }

  const incomeCategories = Object.entries(CATEGORIES).filter(([, v]) => v.type === 'income')
  const expenseCategories = Object.entries(CATEGORIES).filter(([, v]) => v.type === 'expense')
  const relevantCategories = form.type === 'income' ? incomeCategories : expenseCategories

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="card w-full max-w-md border-white/10 shadow-2xl" onClick={e => e.stopPropagation()}>
              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <PlusCircle size={18} className="text-emerald-400" />
                  <h3 className="font-display font-semibold text-white">
                    {editTx ? 'Edit Transaction' : 'New Transaction'}
                  </h3>
                </div>
                <button onClick={onClose} className="btn-ghost p-1.5 rounded-lg">
                  <X size={16} />
                </button>
              </div>

              {/* Form */}
              <div className="p-5 space-y-4">
                {/* Type toggle */}
                <div>
                  <label className="label mb-2 block">Type</label>
                  <div className="flex gap-2">
                    {['income', 'expense'].map(t => (
                      <button
                        key={t}
                        onClick={() => {
                          set('type', t)
                          set('category', t === 'income' ? 'salary' : 'food')
                        }}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all border capitalize
                          ${form.type === t
                            ? t === 'income'
                              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30'
                              : 'bg-red-500/15 text-red-400 border-red-500/30'
                            : 'bg-white/[0.04] text-white/40 border-white/[0.07] hover:bg-white/[0.07]'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="label mb-2 block">Description</label>
                  <input
                    className={`input ${errors.description ? 'border-red-500/50' : ''}`}
                    placeholder="e.g. Monthly Salary, Netflix..."
                    value={form.description}
                    onChange={e => set('description', e.target.value)}
                  />
                  {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
                </div>

                {/* Amount + Date */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label mb-2 block">Amount ($)</label>
                    <input
                      className={`input ${errors.amount ? 'border-red-500/50' : ''}`}
                      type="number"
                      placeholder="0.00"
                      min="0"
                      step="0.01"
                      value={form.amount}
                      onChange={e => set('amount', e.target.value)}
                    />
                    {errors.amount && <p className="text-red-400 text-xs mt-1">{errors.amount}</p>}
                  </div>
                  <div>
                    <label className="label mb-2 block">Date</label>
                    <input
                      className={`input ${errors.date ? 'border-red-500/50' : ''}`}
                      type="date"
                      value={form.date}
                      onChange={e => set('date', e.target.value)}
                    />
                    {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="label mb-2 block">Category</label>
                  <select
                    className="input"
                    value={form.category}
                    onChange={e => set('category', e.target.value)}
                  >
                    {relevantCategories.map(([key, cat]) => (
                      <option key={key} value={key}>{cat.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-2 p-5 pt-0">
                <button onClick={onClose} className="btn-secondary flex-1 justify-center">Cancel</button>
                <button onClick={handleSubmit} className="btn-primary flex-1 justify-center">
                  <Save size={14} />
                  {editTx ? 'Save Changes' : 'Add Transaction'}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

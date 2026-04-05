import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/transactions'

const AppContext = createContext(null)

const STORAGE_KEY = 'finance_dashboard_transactions'

export function AppProvider({ children }) {
  // Transactions - persist to localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : INITIAL_TRANSACTIONS
    } catch {
      return INITIAL_TRANSACTIONS
    }
  })

  // Role state
  const [role, setRole] = useState('admin') // 'admin' | 'viewer'

  // Dark mode
  const [darkMode, setDarkMode] = useState(true)

  // Filters state
  const [filters, setFilters] = useState({
    search: '',
    type: 'all', // 'all' | 'income' | 'expense'
    sortBy: 'date', // 'date' | 'amount'
    sortDir: 'desc', // 'asc' | 'desc'
  })

  // Active page
  const [activePage, setActivePage] = useState('dashboard')

  // Persist transactions
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions))
    } catch {}
  }, [transactions])

  // Dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const addTransaction = useCallback((tx) => {
    const newTx = {
      ...tx,
      id: `t${Date.now()}`,
      amount: parseFloat(tx.amount),
    }
    setTransactions(prev => [newTx, ...prev])
  }, [])

  const updateTransaction = useCallback((id, updates) => {
    setTransactions(prev =>
      prev.map(tx => tx.id === id ? { ...tx, ...updates, amount: parseFloat(updates.amount || tx.amount) } : tx)
    )
  }, [])

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(tx => tx.id !== id))
  }, [])

  const resetTransactions = useCallback(() => {
    setTransactions(INITIAL_TRANSACTIONS)
  }, [])

  // Derived: filtered + sorted transactions
  const filteredTransactions = transactions
    .filter(tx => {
      const matchType = filters.type === 'all' || tx.type === filters.type
      const searchLower = filters.search.toLowerCase()
      const matchSearch = !filters.search ||
        tx.description.toLowerCase().includes(searchLower) ||
        tx.category.toLowerCase().includes(searchLower)
      return matchType && matchSearch
    })
    .sort((a, b) => {
      if (filters.sortBy === 'date') {
        const diff = new Date(b.date) - new Date(a.date)
        return filters.sortDir === 'desc' ? diff : -diff
      }
      if (filters.sortBy === 'amount') {
        return filters.sortDir === 'desc' ? b.amount - a.amount : a.amount - b.amount
      }
      return 0
    })

  // Derived: summary stats
  const stats = {
    totalIncome: transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0),
    totalExpenses: transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    get balance() { return this.totalIncome - this.totalExpenses },
    get savingsRate() {
      return this.totalIncome > 0 ? ((this.totalIncome - this.totalExpenses) / this.totalIncome * 100).toFixed(1) : 0
    }
  }

  return (
    <AppContext.Provider value={{
      transactions,
      filteredTransactions,
      filters,
      setFilters,
      role,
      setRole,
      darkMode,
      setDarkMode,
      activePage,
      setActivePage,
      stats,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      resetTransactions,
      isAdmin: role === 'admin',
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

// Mock transaction data for Finance Dashboard

export const CATEGORIES = {
  // Income categories
  salary: { label: 'Salary', color: '#10b981', type: 'income' },
  freelance: { label: 'Freelance', color: '#34d399', type: 'income' },
  investment: { label: 'Investment', color: '#6ee7b7', type: 'income' },
  other_income: { label: 'Other Income', color: '#a7f3d0', type: 'income' },
  // Expense categories
  housing: { label: 'Housing', color: '#f59e0b', type: 'expense' },
  food: { label: 'Food & Dining', color: '#ef4444', type: 'expense' },
  transport: { label: 'Transport', color: '#3b82f6', type: 'expense' },
  entertainment: { label: 'Entertainment', color: '#8b5cf6', type: 'expense' },
  healthcare: { label: 'Healthcare', color: '#ec4899', type: 'expense' },
  shopping: { label: 'Shopping', color: '#f97316', type: 'expense' },
  utilities: { label: 'Utilities', color: '#06b6d4', type: 'expense' },
  education: { label: 'Education', color: '#84cc16', type: 'expense' },
}

export const INITIAL_TRANSACTIONS = [
  // January
  { id: 't001', date: '2024-01-05', description: 'Monthly Salary', amount: 5500, category: 'salary', type: 'income' },
  { id: 't002', date: '2024-01-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't003', date: '2024-01-10', description: 'Grocery Shopping', amount: 185, category: 'food', type: 'expense' },
  { id: 't004', date: '2024-01-12', description: 'Netflix & Spotify', amount: 28, category: 'entertainment', type: 'expense' },
  { id: 't005', date: '2024-01-14', description: 'Metro Card', amount: 95, category: 'transport', type: 'expense' },
  { id: 't006', date: '2024-01-18', description: 'Freelance Project — UI Design', amount: 1200, category: 'freelance', type: 'income' },
  { id: 't007', date: '2024-01-20', description: 'Electric & Internet', amount: 130, category: 'utilities', type: 'expense' },
  { id: 't008', date: '2024-01-22', description: 'Online Course', amount: 79, category: 'education', type: 'expense' },
  { id: 't009', date: '2024-01-25', description: 'Doctor Visit', amount: 150, category: 'healthcare', type: 'expense' },
  { id: 't010', date: '2024-01-28', description: 'Amazon Purchase', amount: 230, category: 'shopping', type: 'expense' },
  { id: 't011', date: '2024-01-30', description: 'Dividend Income', amount: 320, category: 'investment', type: 'income' },

  // February
  { id: 't012', date: '2024-02-05', description: 'Monthly Salary', amount: 5500, category: 'salary', type: 'income' },
  { id: 't013', date: '2024-02-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't014', date: '2024-02-10', description: 'Restaurant Dinner', amount: 95, category: 'food', type: 'expense' },
  { id: 't015', date: '2024-02-12', description: 'Grocery Shopping', amount: 210, category: 'food', type: 'expense' },
  { id: 't016', date: '2024-02-15', description: 'Freelance — Web Dev', amount: 900, category: 'freelance', type: 'income' },
  { id: 't017', date: '2024-02-16', description: 'Gym Membership', amount: 65, category: 'healthcare', type: 'expense' },
  { id: 't018', date: '2024-02-18', description: 'Uber Rides', amount: 78, category: 'transport', type: 'expense' },
  { id: 't019', date: '2024-02-20', description: 'Clothes Shopping', amount: 320, category: 'shopping', type: 'expense' },
  { id: 't020', date: '2024-02-22', description: 'Streaming Services', amount: 45, category: 'entertainment', type: 'expense' },
  { id: 't021', date: '2024-02-25', description: 'Electric & Internet', amount: 125, category: 'utilities', type: 'expense' },
  { id: 't022', date: '2024-02-28', description: 'Stock Sale Profit', amount: 480, category: 'investment', type: 'income' },

  // March
  { id: 't023', date: '2024-03-05', description: 'Monthly Salary', amount: 5500, category: 'salary', type: 'income' },
  { id: 't024', date: '2024-03-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't025', date: '2024-03-10', description: 'Grocery Shopping', amount: 195, category: 'food', type: 'expense' },
  { id: 't026', date: '2024-03-12', description: 'Freelance — Logo Design', amount: 600, category: 'freelance', type: 'income' },
  { id: 't027', date: '2024-03-14', description: 'Train Tickets', amount: 120, category: 'transport', type: 'expense' },
  { id: 't028', date: '2024-03-16', description: 'Concert Tickets', amount: 180, category: 'entertainment', type: 'expense' },
  { id: 't029', date: '2024-03-18', description: 'Book Purchase', amount: 55, category: 'education', type: 'expense' },
  { id: 't030', date: '2024-03-20', description: 'Pharmacy', amount: 65, category: 'healthcare', type: 'expense' },
  { id: 't031', date: '2024-03-22', description: 'Electric & Internet', amount: 118, category: 'utilities', type: 'expense' },
  { id: 't032', date: '2024-03-25', description: 'Electronics Purchase', amount: 450, category: 'shopping', type: 'expense' },
  { id: 't033', date: '2024-03-28', description: 'Dividend Income', amount: 290, category: 'investment', type: 'income' },

  // April
  { id: 't034', date: '2024-04-05', description: 'Monthly Salary', amount: 5500, category: 'salary', type: 'income' },
  { id: 't035', date: '2024-04-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't036', date: '2024-04-10', description: 'Grocery Shopping', amount: 175, category: 'food', type: 'expense' },
  { id: 't037', date: '2024-04-12', description: 'Freelance — App UI', amount: 1500, category: 'freelance', type: 'income' },
  { id: 't038', date: '2024-04-15', description: 'Café & Restaurants', amount: 135, category: 'food', type: 'expense' },
  { id: 't039', date: '2024-04-16', description: 'Streaming Services', amount: 45, category: 'entertainment', type: 'expense' },
  { id: 't040', date: '2024-04-18', description: 'Public Transport', amount: 88, category: 'transport', type: 'expense' },
  { id: 't041', date: '2024-04-20', description: 'Online Course', amount: 120, category: 'education', type: 'expense' },
  { id: 't042', date: '2024-04-22', description: 'Electric & Internet', amount: 122, category: 'utilities', type: 'expense' },
  { id: 't043', date: '2024-04-25', description: 'Clothing & Accessories', amount: 280, category: 'shopping', type: 'expense' },
  { id: 't044', date: '2024-04-28', description: 'Investment Return', amount: 560, category: 'investment', type: 'income' },

  // May
  { id: 't045', date: '2024-05-05', description: 'Monthly Salary', amount: 5800, category: 'salary', type: 'income' },
  { id: 't046', date: '2024-05-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't047', date: '2024-05-10', description: 'Grocery Shopping', amount: 205, category: 'food', type: 'expense' },
  { id: 't048', date: '2024-05-12', description: 'Freelance — Dashboard Design', amount: 2000, category: 'freelance', type: 'income' },
  { id: 't049', date: '2024-05-14', description: 'Car Maintenance', amount: 350, category: 'transport', type: 'expense' },
  { id: 't050', date: '2024-05-16', description: 'Movie & Events', amount: 90, category: 'entertainment', type: 'expense' },
  { id: 't051', date: '2024-05-18', description: 'Health Insurance', amount: 200, category: 'healthcare', type: 'expense' },
  { id: 't052', date: '2024-05-20', description: 'Books & Subscriptions', amount: 85, category: 'education', type: 'expense' },
  { id: 't053', date: '2024-05-22', description: 'Electric & Internet', amount: 130, category: 'utilities', type: 'expense' },
  { id: 't054', date: '2024-05-25', description: 'Home Appliance', amount: 520, category: 'shopping', type: 'expense' },
  { id: 't055', date: '2024-05-28', description: 'Dividend Income', amount: 410, category: 'investment', type: 'income' },

  // June
  { id: 't056', date: '2024-06-05', description: 'Monthly Salary', amount: 5800, category: 'salary', type: 'income' },
  { id: 't057', date: '2024-06-08', description: 'Apartment Rent', amount: 1400, category: 'housing', type: 'expense' },
  { id: 't058', date: '2024-06-10', description: 'Grocery Shopping', amount: 190, category: 'food', type: 'expense' },
  { id: 't059', date: '2024-06-12', description: 'Freelance — Brand Identity', amount: 1800, category: 'freelance', type: 'income' },
  { id: 't060', date: '2024-06-14', description: 'Vacation Transport', amount: 380, category: 'transport', type: 'expense' },
  { id: 't061', date: '2024-06-16', description: 'Vacation & Entertainment', amount: 650, category: 'entertainment', type: 'expense' },
  { id: 't062', date: '2024-06-18', description: 'Gym & Wellness', amount: 85, category: 'healthcare', type: 'expense' },
  { id: 't063', date: '2024-06-20', description: 'Electric & Internet', amount: 115, category: 'utilities', type: 'expense' },
  { id: 't064', date: '2024-06-22', description: 'Summer Clothing', amount: 410, category: 'shopping', type: 'expense' },
  { id: 't065', date: '2024-06-25', description: 'Freelance Bonus', amount: 500, category: 'other_income', type: 'income' },
  { id: 't066', date: '2024-06-28', description: 'Stock Dividend', amount: 380, category: 'investment', type: 'income' },
]

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function getMonthlyTrend(transactions) {
  const months = {}
  transactions.forEach(tx => {
    const date = new Date(tx.date)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    const label = `${MONTHS[date.getMonth()]} '${String(date.getFullYear()).slice(2)}`
    if (!months[key]) months[key] = { label, income: 0, expense: 0, balance: 0 }
    if (tx.type === 'income') months[key].income += tx.amount
    else months[key].expense += tx.amount
  })
  return Object.values(months).map(m => ({
    ...m,
    balance: m.income - m.expense,
    net: m.income - m.expense,
  }))
}

export function getCategoryBreakdown(transactions) {
  const expenses = transactions.filter(tx => tx.type === 'expense')
  const totals = {}
  expenses.forEach(tx => {
    if (!totals[tx.category]) totals[tx.category] = 0
    totals[tx.category] += tx.amount
  })
  return Object.entries(totals)
    .map(([cat, amount]) => ({
      name: CATEGORIES[cat]?.label || cat,
      value: amount,
      color: CATEGORIES[cat]?.color || '#888',
      category: cat,
    }))
    .sort((a, b) => b.value - a.value)
}

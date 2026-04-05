# FinanceOS — Finance Dashboard

A clean, modern, and responsive Finance Dashboard built with React (Vite) and Tailwind CSS. Demonstrates strong frontend skills, modular component architecture, and clean state management — all with mock data, no backend required.

---

## ✨ Features

### Dashboard Overview
- **Summary Cards** — Total Balance, Income, Expenses, and Savings Rate at a glance
- **Balance Trend Chart** — Area chart showing income vs expenses over time (Recharts)
- **Spending Breakdown** — Pie/donut chart with category-level breakdown
- **Recent Transactions** — Latest 5 transactions inline

### Transactions
- Full sortable, filterable transaction table
- **Search** by description or category
- **Filter** by type: All / Income / Expense
- **Sort** by Date or Amount (ascending/descending)
- Inline **Edit** and **Delete** with confirmation (Admin only)

### Role-Based UI
- **Admin** — Full CRUD: add, edit, delete transactions
- **Viewer** — Read-only: all write controls hidden
- Role switcher in the sidebar; badge shown in header

### Insights
- Highest spending category
- Average monthly expenses
- Income vs Expense comparison bar chart
- Top 5 spending categories with animated progress bars
- Savings rate health indicator

### UX Enhancements
- 🌙 **Dark mode toggle** (default: dark)
- 💾 **LocalStorage persistence** — transactions survive page refresh
- 🎞 **Framer Motion animations** — page transitions, staggered cards, animated bars
- ♻️ **Reset button** — restore original mock data
- Fully **responsive** — mobile, tablet, desktop
- **Empty states** handled gracefully throughout

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool / dev server |
| Tailwind CSS 3 | Utility-first styling |
| Recharts | Charts (area, bar, pie) |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── charts/
│   │   ├── SummaryCards.jsx     # KPI summary cards
│   │   ├── BalanceChart.jsx     # Area chart (income vs expenses)
│   │   └── SpendingChart.jsx    # Donut chart (category breakdown)
│   ├── transactions/
│   │   ├── TransactionTable.jsx # Full table w/ search/filter/sort
│   │   └── TransactionModal.jsx # Add/Edit modal form
│   └── layout/
│       ├── Sidebar.jsx          # Navigation + role switcher
│       └── Header.jsx           # Page title + role badge
├── context/
│   └── AppContext.jsx           # Global state (transactions, filters, role)
├── data/
│   └── transactions.js          # Mock data + helper functions
├── pages/
│   ├── DashboardPage.jsx        # Overview layout
│   ├── TransactionsPage.jsx     # Full transactions view
│   └── InsightsPage.jsx         # Analytics & insights
├── utils/
│   └── format.js                # Currency & date formatters
├── App.jsx                      # Root layout
├── main.jsx                     # Entry point
└── index.css                    # Tailwind + custom styles
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Clone or unzip the project
cd finance-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🔐 Role System

| Feature | Admin | Viewer |
|---------|-------|--------|
| View Dashboard | ✅ | ✅ |
| View Transactions | ✅ | ✅ |
| View Insights | ✅ | ✅ |
| Add Transaction | ✅ | ❌ |
| Edit Transaction | ✅ | ❌ |
| Delete Transaction | ✅ | ❌ |

Switch roles via the **sidebar role switcher** (bottom left).

---

## 💡 Notes

- All data is **mock only** — no API calls, no backend
- Transactions are **persisted in localStorage** — use the reset button (↺) to restore defaults
- Dark mode is on by default; toggle with the ☀/🌙 button in the sidebar

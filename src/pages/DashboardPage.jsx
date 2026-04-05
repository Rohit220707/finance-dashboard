import SummaryCards from '../components/charts/SummaryCards'
import BalanceChart from '../components/charts/BalanceChart'
import SpendingChart from '../components/charts/SpendingChart'
import TransactionTable from '../components/transactions/TransactionTable'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <SummaryCards />

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3">
          <BalanceChart />
        </div>
        <div className="xl:col-span-2">
          <SpendingChart />
        </div>
      </div>

      <TransactionTable compact />
    </div>
  )
}

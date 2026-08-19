import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  Banknote, TrendingUp, ShoppingCart, Users, Medal, BarChart3, Wallet, ChevronRight,
} from 'lucide-react'
import { useSalesStore } from '../store/salesStore'
import { PageHeader, StatCard, Card, CardHeader, CardBody, Button } from '../components/ui'
import { naira } from '../lib/format'

export default function Sales() {
  const orders = useSalesStore((s) => s.orders)
  const getDashboard = useSalesStore((s) => s.getDashboard)
  const dash = getDashboard()
  const expenseStats = getExpenseStats()

  const monthProfit = expenseStats.monthRevenue - expenseStats.monthExpenses
  const margin = expenseStats.monthRevenue > 0 ? Math.round((monthProfit / expenseStats.monthRevenue) * 100) : 0

  const recentSales = useMemo(
    () => [...orders].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 8),
    [orders]
  )

  const productBars = dash.topProducts.slice(0, 6)
  const maxProduct = Math.max(...productBars.map(([, v]) => v), 1)

  return (
    <div>
      <PageHeader
        icon={Banknote}
        title="Sales"
        subtitle="Revenue analytics across the shop and farm counter"
        breadcrumb="Finance"
        actions={
          <Link to="/orders">
            <Button size="sm" icon={TrendingUp}>Record Sale</Button>
          </Link>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Revenue" value={naira(dash.totalRevenue)} icon={Banknote} variant="success" hint={`${dash.totalOrders} orders all-time`} />
        <StatCard label="Month Revenue" value={naira(dash.monthRevenue)} icon={TrendingUp} variant="info" hint={`${dash.monthCount} orders this month`} />
        <StatCard label="Month Profit" value={naira(monthProfit)} icon={Wallet} variant={monthProfit >= 0 ? 'success' : 'danger'} hint={`${margin}% margin`} />
        <StatCard label="Avg Order Value" value={naira(dash.avgOrderValue)} icon={ShoppingCart} variant="purple" hint={`Best seller: ${dash.bestSeller}`} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader title="Top Selling Products" subtitle="By revenue" icon={Medal} />
          <CardBody>
            {productBars.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-8">No sales recorded yet</p>
            ) : (
              <div className="space-y-3">
                {productBars.map(([name, value]) => (
                  <div key={name}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-stone-700 truncate max-w-[60%]">{name}</span>
                      <span className="font-semibold text-stone-800 shrink-0">{naira(value)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-agri-600 to-agri-400 transition-all duration-700"
                        style={{ width: `${(value / maxProduct) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Top Staff" subtitle="By sales recorded" icon={Users} />
          <CardBody>
            {dash.topStaff.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-8">No staff sales yet</p>
            ) : (
              <div className="space-y-3">
                {dash.topStaff.map(([staff, value], i) => (
                  <div key={staff} className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 ${
                      i === 0 ? 'bg-amber-100 text-amber-700' : i === 1 ? 'bg-stone-100 text-stone-600' : i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-stone-50 text-stone-400'
                    }`}>
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-700 truncate">{staff}</p>
                      <p className="text-xs text-stone-400">{naira(value)} recorded</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader title="Top Categories" icon={BarChart3} />
          <CardBody>
            {dash.topCategories.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-6">No data yet</p>
            ) : (
              <div className="space-y-2.5">
                {dash.topCategories.slice(0, 6).map(([cat, value]) => (
                  <div key={cat} className="flex justify-between text-sm">
                    <span className="text-stone-600 truncate">{cat}</span>
                    <span className="font-semibold text-stone-800 shrink-0">{naira(value)}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent Sales"
            subtitle="Latest orders recorded"
            actions={
              <Link to="/orders" className="text-xs font-semibold text-agri-600 hover:underline inline-flex items-center gap-1">
                View all <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            }
          />
          <CardBody className="p-0">
            <div className="overflow-x-auto scrollbar-thin">
              <table className="w-full text-sm min-w-[560px]">
                <thead>
                  <tr className="border-b border-stone-100 bg-stone-50/60">
                    {['Order', 'Customer', 'Total', 'Payment', 'Date'].map((h) => (
                      <th key={h} className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider text-left whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentSales.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-stone-400 text-sm">No sales yet</td>
                    </tr>
                  ) : (
                    recentSales.map((o) => (
                      <tr key={o.id} className="border-b border-stone-50 hover:bg-stone-50/50 transition-colors">
                        <td className="px-4 py-3 font-semibold text-stone-700">{o.id}</td>
                        <td className="px-4 py-3 text-stone-600">{o.customerName || 'Walk-in customer'}</td>
                        <td className="px-4 py-3 font-semibold text-stone-800">{naira(o.total)}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            o.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-700' : o.paymentStatus === 'partial' ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {o.paymentStatus || 'paid'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-stone-500 text-xs whitespace-nowrap">{o.date}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
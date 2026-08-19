import { useMemo } from 'react'
import { BarChart3, Banknote, PiggyBank, TrendingUp, Wallet, Package, ShoppingCart, Truck } from 'lucide-react'
import { useSalesStore } from '../store/salesStore'
import { useExpenseStore } from '../store/expenseStore'
import { useInventoryStore } from '../store/inventoryStore'
import { useLivestockStore } from '../store/liveStockStore'
import { useEggStore } from '../store/eggStore'
import { useFishStore } from '../store/fishStore'
import { useDogStore } from '../store/dogStore'
import { useDeliveryStore } from '../store/deliveryStore'
import { PageHeader, StatCard, Card, CardHeader, CardBody, Button } from '../components/ui'
import { naira } from '../lib/format'

const currency = (v) => naira(Number(v) || 0)

export default function Reports() {
  const orders = useSalesStore((s) => s.orders)
  const getDashboard = useSalesStore((s) => s.getDashboard)
  const dash = getDashboard()
  const expenseRecords = useExpenseStore((s) => s.expenses)
  const getExpenseStats = useExpenseStore((s) => s.getStats)
  const expenses = getExpenseStats()
  const getInvStats = useInventoryStore((s) => s.getStats)
  const inv = getInvStats()
  const getAllStats = useLivestockStore((s) => s.getAllStats)
  const livestock = getAllStats()
  const getEggStats = useEggStore((s) => s.getStats)
  const eggs = getEggStats()
  const getFishStats = useFishStore((s) => s.getStats)
  const fish = getFishStats()
  const getDogStats = useDogStore((s) => s.getStats)
  const dogs = getDogStats()
  const getDelivStats = useDeliveryStore((s) => s.getStats)
  const deliv = getDelivStats()

  const now = new Date()
  const monthKey = now.toISOString().slice(0, 7)

  const monthOrders = orders.filter((o) => (o.date || '').startsWith(monthKey))
  const monthRevenue = monthOrders.reduce((s, o) => s + o.total, 0)
  const monthExpenses = (expenseRecords || [])
    .filter((e) => (e.date || '').startsWith(monthKey))
    .reduce((s, e) => s + Number(e.amount || 0), 0)

  const profit = dash.totalRevenue - expenses.totalExpenses
  const margin = dash.totalRevenue > 0 ? Math.round((profit / dash.totalRevenue) * 100) : 0

  const rows = useMemo(() => {
    const catTotals = {}
    for (const o of orders) {
      for (const it of o.items || []) {
        const c = it.category || 'General'
        catTotals[c] = (catTotals[c] || 0) + Number(it.total || it.unitPrice * it.quantity || 0)
      }
    }
    return Object.entries(catTotals).sort((a, b) => b[1] - a[1])
  }, [orders])

  const rowsPay = useMemo(() => {
    const p = {}
    for (const o of orders) {
      p[o.paymentMethod || 'cash'] = (p[o.paymentMethod || 'cash'] || 0) + 1
    }
    return Object.entries(p).sort((a, b) => b[1] - a[1])
  }, [orders])

  return (
    <div>
      <PageHeader
        icon={BarChart3}
        title="Reports"
        subtitle="Farm-wide performance summary — export or review at a glance"
        breadcrumb="Finance"
        actions={
          <Button
            size="sm"
            icon={BarChart3}
            onClick={() => window.print()}
          >
            Print Report
          </Button>
        }
      />

      <div className="dash-grid mb-6 print:hidden">
        <StatCard label="Total Revenue" value={currency(dash.totalRevenue)} icon={Banknote} variant="success" hint={`${dash.totalOrders} orders all-time`} />
        <StatCard label="Total Expenses" value={currency(expenses.totalExpenses)} icon={PiggyBank} variant="warning" hint={`${expenses.expenseCount} records`} />
        <StatCard label="Net Profit" value={currency(profit)} icon={Wallet} variant={profit >= 0 ? 'success' : 'danger'} hint={`${margin}% margin`} />
        <StatCard label="Avg Order Value" value={currency(dash.avgOrderValue)} icon={TrendingUp} variant="purple" hint={`Best seller: ${dash.bestSeller}`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6 print:grid-cols-1">
        <Card>
          <CardHeader title="Revenue by Category" icon={ShoppingCart} />
          <CardBody>
            {rows.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-6">No sales data</p>
            ) : (
              <div className="space-y-2.5">
                {rows.slice(0, 8).map(([cat, v]) => (
                  <div key={cat} className="flex justify-between text-sm">
                    <span className="text-stone-600 truncate">{cat}</span>
                    <span className="font-semibold text-stone-800 shrink-0">{currency(v)}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Payment Methods" icon={Banknote} />
          <CardBody>
            {rowsPay.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-6">No payment data</p>
            ) : (
              <div className="space-y-2.5">
                {rowsPay.map(([m, n]) => (
                  <div key={m} className="flex justify-between text-sm">
                    <span className="text-stone-600 capitalize truncate">{m.replace(/_/g, ' ')}</span>
                    <span className="font-semibold text-stone-800 shrink-0">{n} order{n > 1 ? 's' : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Spending by Category" icon={PiggyBank} />
          <CardBody>
            {expenses.topCategories.length === 0 ? (
              <p className="text-sm text-stone-400 text-center py-6">No expense data</p>
            ) : (
              <div className="space-y-2.5">
                {expenses.topCategories.slice(0, 8).map(([cat, v]) => (
                  <div key={cat} className="flex justify-between text-sm">
                    <span className="text-stone-600 capitalize truncate">{cat.replace(/-/g, ' ')}</span>
                    <span className="font-semibold text-stone-800 shrink-0">{currency(v)}</span>
                  </div>
                ))}
              </div>
            )}
          </CardBody>
        </Card>
      </div>

      <Card className="print:break-before-page">
        <CardHeader title="Farm Production Summary" subtitle={`Period: month of ${now.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}`} icon={Package} />
        <CardBody>
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50/60">
                  {['Section', 'Metric', 'Value', 'Notes'].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider text-left whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Sales</td>
                  <td className="px-4 py-3 text-stone-500">Month revenue / orders</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{currency(monthRevenue)} / {monthOrders.length}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">Top product: {dash.bestSeller}</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Expenses</td>
                  <td className="px-4 py-3 text-stone-500">Month spend</td>
                  <td className="px-4 py-3 font-bold text-red-600">{currency(monthExpenses)}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">Top category: {expenses.topCategories[0]?.[0] || '—'}</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Livestock</td>
                  <td className="px-4 py-3 text-stone-500">Animals in stock</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{livestock.totalAnimals.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{livestock.activeBatches} batches · {livestock.mortalityRate}% mortality</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Eggs</td>
                  <td className="px-4 py-3 text-stone-500">Current stock</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{eggs.currentStock.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{eggs.totalSold.toLocaleString()} sold all-time</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Fish</td>
                  <td className="px-4 py-3 text-stone-500">Fish in water</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{fish.totalFish.toLocaleString()}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{fish.growing} growing ponds</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Dogs</td>
                  <td className="px-4 py-3 text-stone-500">Kennel status</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{dogs.available} available</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{dogs.reserved} reserved · {dogs.sold} sold</td>
                </tr>
                <tr className="border-b border-stone-50">
                  <td className="px-4 py-3 font-semibold text-stone-700">Inventory</td>
                  <td className="px-4 py-3 text-stone-500">Store stock value</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{currency(inv.totalValue)}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{inv.lowStock} low · {inv.outOfStock} out</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-stone-700">Deliveries</td>
                  <td className="px-4 py-3 text-stone-500">Active / delivered</td>
                  <td className="px-4 py-3 font-bold text-stone-800">{deliv.activeDeliveries} / {deliv.delivered}</td>
                  <td className="px-4 py-3 text-xs text-stone-400">{currency(deliv.totalFees)} fees collected</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-stone-400 mt-4 flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5" />
            Generated {now.toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })} · AgriBridge Hub
          </p>
        </CardBody>
      </Card>
    </div>
  )
}
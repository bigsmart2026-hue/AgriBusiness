import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutDashboard, Banknote, ShoppingCart, Boxes, PiggyBank,
  Egg, Fish, Dog, TrendingUp, AlertTriangle, Truck, ChevronRight,
  ClipboardList,
} from 'lucide-react'
import { useSalesStore } from '../store/salesStore'
import { useExpenseStore } from '../store/expenseStore'
import { useInventoryStore } from '../store/inventoryStore'
import { useLivestockStore } from '../store/liveStockStore'
import { useEggStore } from '../store/eggStore'
import { useFishStore } from '../store/fishStore'
import { useDogStore } from '../store/dogStore'
import { useDeliveryStore } from '../store/deliveryStore'
import { useHealthStore } from '../store/healthStore'
import { PageHeader, StatCard, Badge, Card, CardHeader, CardBody, Button } from '../components/ui'
import { useAuthStore } from '../store/authStore'

const orderStatusOptions = [
  { value: 'pending', label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'confirmed', label: 'Confirmed', color: 'text-blue-700', bg: 'bg-blue-100' },
  { value: 'processing', label: 'Processing', color: 'text-indigo-700', bg: 'bg-indigo-100' },
  { value: 'completed', label: 'Completed', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-100' },
]

function MiniBar({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="flex items-end gap-1.5 h-28">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1.5 min-w-0">
          <div
            className="w-full rounded-t-md bg-gradient-to-t from-agri-600 to-agri-400 transition-all duration-500"
            style={{ height: `${Math.max((d.value / max) * 100, 3)}%` }}
            title={`${d.label}: ₦${d.value.toLocaleString()}`}
          />
          <span className="text-[10px] text-stone-400 truncate w-full text-center">{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const profile = useAuthStore((s) => s.profile)
  const orders = useSalesStore((s) => s.orders)
  const getDashboard = useSalesStore((s) => s.getDashboard)
  const dash = getDashboard()
  const getExpenseStats = useExpenseStore((s) => s.getStats)
  const expenses = getExpenseStats()
  const inventoryItems = useInventoryStore((s) => s.items)
  const getInvStats = useInventoryStore((s) => s.getStats)
  const inv = getInvStats()
  const getAllStats = useLivestockStore((s) => s.getAllStats)
  const livestocks = getAllStats()
  const getEggStats = useEggStore((s) => s.getStats)
  const eggs = getEggStats()
  const getFishStats = useFishStore((s) => s.getStats)
  const fish = getFishStats()
  const getDogStats = useDogStore((s) => s.getStats)
  const dogs = getDogStats()
  const getDelivStats = useDeliveryStore((s) => s.getStats)
  const deliv = getDelivStats()
  const getUpcomingVaccinations = useHealthStore((s) => s.getUpcomingVaccinations)
  const vaxReminders = getUpcomingVaccinations(7)

  const weekData = useMemo(() => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const now = new Date()
    const start = new Date(now)
    start.setDate(now.getDate() - now.getDay())
    return days.map((label, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      const ds = d.toISOString().split('T')[0]
      return {
        label,
        value: orders.filter((o) => o.date === ds).reduce((s, o) => s + o.total, 0),
      }
    })
  }, [orders])

  const recentOrders = useMemo(
    () => [...orders].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '')).slice(0, 6),
    [orders]
  )

  const lowStock = inventoryItems.filter(
    (i) => i.isAvailable && i.stockQuantity > 0 && i.stockQuantity <= i.minimumStock
  )

  const monthProfit = expenses.monthRevenue - expenses.monthExpenses
  const margin = expenses.monthRevenue > 0 ? Math.round((monthProfit / expenses.monthRevenue) * 100) : 0

  const firstName = profile?.name?.split(' ')[0] || (profile?.email?.split('@')[0] || 'there').replace(/\./g, ' ')

  return (
    <div>
      <PageHeader
        icon={LayoutDashboard}
        title={`Welcome back, ${firstName}`}
        subtitle={`Here's what's happening at the farm today · ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}`}
        actions={
          <Link to="/orders">
            <Button variant="secondary" size="sm" icon={ClipboardList}>Manage Orders</Button>
          </Link>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard
          label="Revenue (Month)"
          value={`₦${dash.monthRevenue.toLocaleString()}`}
          icon={Banknote}
          variant="success"
          hint={`${dash.monthCount} orders this month`}
        />
        <StatCard
          label="Expenses (Month)"
          value={`₦${expenses.monthExpenses.toLocaleString()}`}
          icon={PiggyBank}
          variant="warning"
          hint={`${expenses.expenseCount} total records`}
        />
        <StatCard
          label="Net Profit (Month)"
          value={`₦${monthProfit.toLocaleString()}`}
          icon={TrendingUp}
          variant={monthProfit >= 0 ? 'success' : 'danger'}
          hint={`${margin}% margin`}
        />
        <StatCard
          label="Inventory Value"
          value={`₦${inv.totalValue.toLocaleString()}`}
          icon={Boxes}
          variant="info"
          hint={`${inv.lowStock} low · ${inv.outOfStock} out of stock`}
        />
        <StatCard
          label="Livestock"
          value={livestocks.totalAnimals.toLocaleString()}
          icon={Egg}
          variant="purple"
          hint={`${livestocks.activeBatches} active batches · ${livestocks.mortalityRate}% mortality`}
        />
        <StatCard
          label="Fish Ponds"
          value={fish.totalFish.toLocaleString()}
          icon={Fish}
          variant="info"
          hint={`${fish.growing} growing ponds`}
        />
        <StatCard
          label="Eggs (Current Stock)"
          value={eggs.currentStock.toLocaleString()}
          icon={Egg}
          variant="warning"
          hint={`${eggs.todayProduced} produced today`}
        />
        <StatCard
          label="Dogs (Available)"
          value={dogs.available}
          icon={Dog}
          variant="purple"
          hint={`${dogs.reserved} reserved · ${dogs.sold} sold`}
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader title="Sales This Week" subtitle="Revenue per day" icon={TrendingUp} />
          <CardBody>
            <MiniBar data={weekData} />
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Alerts" subtitle="Needs attention" icon={AlertTriangle} />
          <CardBody className="space-y-3">
            {vaxReminders.length > 0 && (
              <Link to="/livestock" className="block">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100/70 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-amber-900">
                      {vaxReminders.filter((v) => v.status === 'overdue').length} vaccination{vaxReminders.filter((v) => v.status === 'overdue').length !== 1 && 's'} overdue
                    </p>
                    <p className="text-xs text-amber-700 mt-0.5">
                      {vaxReminders.length} batch{vaxReminders.length !== 1 && 'es'} due within 7 days
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
                </div>
              </Link>
            )}

            {lowStock.length > 0 && (
              <Link to="/inventory" className="block">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-red-50 border border-red-200 hover:bg-red-100/70 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                    <Boxes className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-red-900">{lowStock.length} products running low</p>
                    <p className="text-xs text-red-700 mt-0.5">
                      {lowStock.slice(0, 3).map((i) => i.name).join(', ')}
                      {lowStock.length > 3 ? ` +${lowStock.length - 3} more` : ''}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-red-400 shrink-0 mt-1" />
                </div>
              </Link>
            )}

            {deliv.activeDeliveries > 0 && (
              <Link to="/deliveries" className="block">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-sky-50 border border-sky-200 hover:bg-sky-100/70 transition-colors">
                  <span className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-sky-900">{deliv.activeDeliveries} active deliveries</p>
                    <p className="text-xs text-sky-700 mt-0.5">
                      {deliv.todayScheduled} scheduled today · {deliv.todayDelivered} delivered
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                </div>
              </Link>
            )}

            {vaxReminders.length === 0 && lowStock.length === 0 && deliv.activeDeliveries === 0 && (
              <p className="text-sm text-stone-400 text-center py-6">
                All clear — no alerts right now.
              </p>
            )}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader
          title="Recent Orders"
          subtitle="Latest orders across the shop and farm sales"
          icon={ShoppingCart}
          actions={
            <Link to="/orders" className="text-xs font-semibold text-agri-600 hover:underline inline-flex items-center gap-1">
              View all <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          }
        />
        <CardBody className="p-0">
          <div className="overflow-x-auto scrollbar-thin">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50/60">
                  {['Order', 'Customer', 'Items', 'Total', 'Status', 'Date'].map((h) => (
                    <th key={h} className="px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider text-left whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-stone-400 text-sm">
                      No orders yet. Sales will appear here.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((o) => (
                    <tr key={o.id} className="border-b border-stone-50 hover:bg-stone-50/50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-stone-700">{o.id}</td>
                      <td className="px-4 py-3 text-stone-600">
                        {o.customerName || 'Walk-in customer'}
                      </td>
                      <td className="px-4 py-3 text-stone-600">
                        {(o.items || []).reduce((n, i) => n + Number(i.quantity || 0), 0)} item(s)
                      </td>
                      <td className="px-4 py-3 font-semibold text-stone-800">₦{o.total.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <Badge
                          color={(orderStatusOptions.find((s) => s.value === o.status) || {}).color || 'text-stone-600'}
                          bg={(orderStatusOptions.find((s) => s.value === o.status) || {}).bg || 'bg-stone-100'}
                        >
                          {(orderStatusOptions.find((s) => s.value === o.status) || { label: o.status || 'pending' }).label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-stone-500 text-xs whitespace-nowrap">
                        {o.createdAt
                          ? new Date(o.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
                          : o.date}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  )
}
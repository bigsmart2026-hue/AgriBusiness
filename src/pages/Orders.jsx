import { useMemo, useState } from 'react'
import {
  ShoppingCart, Plus, Eye, CheckCircle2, XCircle, Banknote, Package, Truck, MapPin, Phone, Mail,
} from 'lucide-react'
import { useSalesStore, sampleProducts } from '../store/salesStore'
import { useDeliveryStore } from '../store/deliveryStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  Badge, StatusBadge, SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira, dateOnly, timeAgo } from '../lib/format'

const orderStatusOptions = [
  { value: 'pending', label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'confirmed', label: 'Confirmed', color: 'text-blue-700', bg: 'bg-blue-100' },
  { value: 'processing', label: 'Processing', color: 'text-indigo-700', bg: 'bg-indigo-100' },
  { value: 'completed', label: 'Completed', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-100' },
]

const paymentStatusOptions = [
  { value: 'paid', label: 'Paid', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'pending', label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'partial', label: 'Partial', color: 'text-sky-700', bg: 'bg-sky-100' },
  { value: 'unpaid', label: 'Unpaid', color: 'text-red-700', bg: 'bg-red-100' },
]

const emptyOrderForm = {
  customerName: '',
  customerContact: '',
  items: [{ name: '', quantity: 1, unitPrice: '' }],
  paymentMethod: 'cash',
  paymentStatus: 'paid',
  notes: '',
}

export default function Orders() {
  const orders = useSalesStore((s) => s.orders)
  const addOrder = useSalesStore((s) => s.addOrder)
  const updateOrder = useSalesStore((s) => s.updateOrder)
  const addDelivery = useDeliveryStore((s) => s.addDelivery)
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [viewing, setViewing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyOrderForm)
  const [cancelling, setCancelling] = useState(null)

  const getDashboard = useSalesStore((s) => s.getDashboard)
  const dash = getDashboard()

  const filtered = useMemo(() => {
    let list = orders
    if (statusFilter !== 'all') list = list.filter((o) => (o.status || 'pending') === statusFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          (o.customerName || '').toLowerCase().includes(q) ||
          (o.customerContact || '').toLowerCase().includes(q)
      )
    }
    return list
  }, [orders, query, statusFilter])

  const setField = (f, v) => setForm((prev) => ({ ...prev, [f]: v }))

  const updateItemLine = (idx, f, v) =>
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((it, i) => (i === idx ? { ...it, [f]: v } : it)),
    }))

  const addItemLine = () =>
    setForm((prev) => ({ ...prev, items: [...prev.items, { name: '', quantity: 1, unitPrice: '' }] }))

  const removeItemLine = (idx) =>
    setForm((prev) => ({ ...prev, items: prev.items.filter((_, i) => i !== idx) }))

  const lineSubtotal = (it) => (Number(it.unitPrice) || 0) * (Number(it.quantity) || 0)
  const formSubtotal = form.items.reduce((s, it) => s + lineSubtotal(it), 0)

  const submitOrder = () => {
    if (!form.customerName.trim()) {
      toast.error('Customer name is required')
      return
    }
    const validItems = form.items.filter((it) => it.name.trim() && Number(it.quantity) > 0)
    if (validItems.length === 0) {
      toast.error('Add at least one item')
      return
    }
    addOrder({
      customerName: form.customerName,
      customerContact: form.customerContact,
      items: validItems.map((it) => ({ name: it.name, quantity: Number(it.quantity), unitPrice: Number(it.unitPrice) || 0, total: lineSubtotal(it) })),
      subtotal: formSubtotal,
      total: formSubtotal,
      paymentMethod: form.paymentMethod,
      paymentStatus: form.paymentStatus,
      status: form.paymentStatus === 'pending' || form.paymentStatus === 'unpaid' ? 'pending' : 'confirmed',
      notes: form.notes,
      staff: 'Sales Staff',
    })
    addNotification({
      type: 'new-order',
      title: 'New order recorded',
      message: `${form.customerName} — ₦${formSubtotal.toLocaleString()}`,
      link: '/orders',
    })
    toast.success('Order recorded')
    setCreating(false)
    setForm(emptyOrderForm)
  }

  const advanceStatus = (order) => {
    const flow = ['pending', 'confirmed', 'processing', 'completed']
    const idx = flow.indexOf(order.status)
    if (idx === -1 || idx >= flow.length - 1) return
    const next = flow[idx + 1]
    updateOrder(order.id, { status: next })
    if (next === 'completed') {
      addNotification({
        type: 'payment-received',
        title: 'Order completed',
        message: `${order.id} marked as completed`,
      })
    }
    toast.success(`Order marked ${next}`)
  }

  const markPaid = (order) => {
    updateOrder(order.id, { paymentStatus: 'paid' })
    toast.success('Payment recorded')
  }

  const cancelOrder = () => {
    updateOrder(cancelling.id, { status: 'cancelled' })
    toast.success('Order cancelled')
    setCancelling(null)
  }

  const createDelivery = (order) => {
    const customer = order.customer || {}
    addDelivery({
      orderRef: order.id,
      customerName: order.customerName || customer.name || customer.fullName || 'Walk-in customer',
      customerAddress: customer.address ? `${customer.address}, ${customer.city || ''}, ${customer.state || ''}` : '',
      customerPhone: order.customerContact || customer.phone || '',
      deliveryFee: order.deliveryFee || 0,
      status: 'pending',
      notes: order.notes || '',
    })
    updateOrder(order.id, { deliveryStatus: 'pending' })
    toast.success('Delivery scheduled')
  }

  return (
    <div>
      <PageHeader
        icon={ShoppingCart}
        title="Orders"
        subtitle="Track shop orders and farm sales from placement to delivery"
        breadcrumb="Sales"
        actions={
          <Button size="sm" icon={Plus} onClick={() => setCreating(true)}>
            Record Sale
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Revenue" value={naira(dash.totalRevenue)} icon={Banknote} variant="success" hint={`${dash.totalOrders} orders`} />
        <StatCard label="Revenue (Today)" value={naira(dash.todayRevenue)} icon={Banknote} variant="info" hint={`${dash.todayCount} orders today`} />
        <StatCard label="Pending" value={orders.filter((o) => (o.status || 'pending') === 'pending').length} icon={Package} variant="warning" hint="Awaiting confirmation" />
        <StatCard label="Avg Order Value" value={naira(dash.avgOrderValue)} icon={ShoppingCart} variant="purple" hint={`Best seller: ${dash.bestSeller}`} />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search order ID, customer, phone..."
              className="sm:max-w-xs"
            />
            <div className="flex items-center gap-1.5 text-xs flex-wrap">
              {['all', 'pending', 'confirmed', 'processing', 'completed', 'cancelled'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
                    statusFilter === s
                      ? 'bg-agri-600 text-white'
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        }
        emptyMessage="No orders found"
        emptyAction={<Button size="sm" onClick={() => setCreating(true)}>Record your first sale</Button>}
        columns={[
          {
            key: 'id',
            label: 'Order',
            render: (o) => (
              <div>
                <p className="font-semibold text-stone-800">{o.id}</p>
                <p className="text-xs text-stone-400">{timeAgo(o.createdAt || o.date)}</p>
              </div>
            ),
          },
          {
            key: 'customer',
            label: 'Customer',
            render: (o) => (
              <div>
                <p className="font-medium text-stone-700">{o.customerName || 'Walk-in customer'}</p>
                {o.customerContact && <p className="text-xs text-stone-400">{o.customerContact}</p>}
              </div>
            ),
          },
          {
            key: 'items',
            label: 'Items',
            render: (o) => (
              <span className="text-stone-600">
                {(o.items || []).reduce((n, i) => n + Number(i.quantity || 0), 0)} item(s)
              </span>
            ),
          },
          {
            key: 'total',
            label: 'Total',
            render: (o) => (
              <span className="font-bold text-stone-800 whitespace-nowrap">{naira(o.total)}</span>
            ),
          },
          {
            key: 'status',
            label: 'Status',
            render: (o) => <StatusBadge value={o.status || 'pending'} options={orderStatusOptions} />,
          },
          {
            key: 'payment',
            label: 'Payment',
            render: (o) => <StatusBadge value={o.paymentStatus || 'pending'} options={paymentStatusOptions} />,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (o) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => setViewing(o)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="View details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {(o.status === 'pending' || o.status === 'confirmed' || o.status === 'processing') && (
                  <button
                    onClick={() => advanceStatus(o)}
                    className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                    title="Advance status"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
                {o.paymentStatus !== 'paid' && (
                  <button
                    onClick={() => markPaid(o)}
                    className="p-1.5 rounded-lg text-green-600 hover:bg-green-50 transition-colors"
                    title="Mark as paid"
                  >
                    <Banknote className="w-4 h-4" />
                  </button>
                )}
                {(o.status === 'pending' || o.status === 'confirmed') && (
                  <button
                    onClick={() => setCancelling(o)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Cancel order"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? `Order ${viewing.id}` : ''}
        size="lg"
        footer={
          viewing && (
            <>
              {!viewing.customer && (
                <Button variant="secondary" size="sm" icon={Truck} onClick={() => { createDelivery(viewing); setViewing(null) }}>
                  Create Delivery
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={() => setViewing(null)}>Close</Button>
            </>
          )
        }
      >
        {viewing && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <Badge color={(orderStatusOptions.find((s) => s.value === viewing.status) || {}).color || 'text-stone-600'} bg={(orderStatusOptions.find((s) => s.value === viewing.status) || {}).bg || 'bg-stone-100'}>
                Status: {(orderStatusOptions.find((s) => s.value === viewing.status) || { label: viewing.status || 'pending' }).label}
              </Badge>
              <Badge color={(paymentStatusOptions.find((s) => s.value === viewing.paymentStatus) || {}).color || 'text-stone-600'} bg={(paymentStatusOptions.find((s) => s.value === viewing.paymentStatus) || {}).bg || 'bg-stone-100'}>
                {(paymentStatusOptions.find((s) => s.value === viewing.paymentStatus) || { label: viewing.paymentStatus || 'unpaid' }).label}
              </Badge>
              {viewing.paymentMethod && (
                <Badge color="text-slate-700" bg="bg-slate-100">
                  {viewing.paymentMethod.replace(/_/g, ' ')}
                </Badge>
              )}
            </div>

            {viewing.customer && (
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="flex items-start gap-2">
                  <Phone className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                  <span className="text-stone-600">{viewing.customer.phone || '—'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                  <span className="text-stone-600">{viewing.customer.email || '—'}</span>
                </div>
                <div className="flex items-start gap-2 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                  <span className="text-stone-600">
                    {viewing.customer.address ? `${viewing.customer.address}, ${viewing.customer.city || ''}, ${viewing.customer.state || ''}` : 'No delivery address on file'}
                  </span>
                </div>
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Items</h4>
              <div className="overflow-x-auto scrollbar-thin rounded-xl border border-stone-100">
                <table className="w-full text-sm min-w-[480px]">
                  <thead>
                    <tr className="bg-stone-50/60 border-b border-stone-100">
                      <th className="px-3 py-2 text-left text-xs font-semibold text-stone-500">Item</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-stone-500">Qty</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-stone-500">Unit Price</th>
                      <th className="px-3 py-2 text-right text-xs font-semibold text-stone-500">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(viewing.items || []).map((it, i) => (
                      <tr key={i} className="border-b border-stone-50 last:border-0">
                        <td className="px-3 py-2 font-medium text-stone-700">{it.name || it.productName}</td>
                        <td className="px-3 py-2 text-right text-stone-600">{it.quantity}</td>
                        <td className="px-3 py-2 text-right text-stone-600">{naira(Number(it.unitPrice) || 0)}</td>
                        <td className="px-3 py-2 text-right font-semibold text-stone-800">{naira(Number(it.total) || Number(it.unitPrice) * it.quantity || 0)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-1.5 text-sm bg-stone-50 rounded-xl p-4">
              <div className="flex justify-between"><span className="text-stone-500">Subtotal</span><span className="font-medium text-stone-700">{naira(viewing.subtotal || 0)}</span></div>
              {Number(viewing.discount) > 0 && (
                <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-{naira(viewing.discount)}</span></div>
              )}
              {Number(viewing.deliveryFee) > 0 && (
                <div className="flex justify-between"><span className="text-stone-500">Delivery fee</span><span className="font-medium text-stone-700">{naira(viewing.deliveryFee)}</span></div>
              )}
              <div className="flex justify-between pt-1.5 border-t border-stone-200">
                <span className="font-bold text-stone-800">Total</span>
                <span className="font-bold text-stone-800">{naira(viewing.total || 0)}</span>
              </div>
            </div>

            <p className="text-xs text-stone-400">
              Placed {dateOnly(viewing.createdAt || viewing.date)}
              {viewing.estimatedDelivery ? ` · Est. delivery ${dateOnly(viewing.estimatedDelivery)}` : ''}
            </p>
          </div>
        )}
      </Modal>

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Record New Sale"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={submitOrder} icon={CheckCircle2}>Save Order</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Customer Name" required>
              <Input
                value={form.customerName}
                onChange={(e) => setField('customerName', e.target.value)}
                placeholder="e.g. Chioma Okafor"
                autoFocus
              />
            </Field>
            <Field label="Customer Contact">
              <Input
                value={form.customerContact}
                onChange={(e) => setField('customerContact', e.target.value)}
                placeholder="Phone or email"
              />
            </Field>
          </div>

          <Field label="Items" required hint="Choose a product or type a custom name">
            <div className="space-y-2">
              {form.items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-[1fr_70px_110px_auto] sm:grid-cols-[1fr_80px_120px_auto] gap-2">
                  <select
                    className="h-9 rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-700 outline-none focus:border-agri-500"
                    value={it.name}
                    onChange={(e) => updateItemLine(idx, 'name', e.target.value)}
                  >
                    <option value="">Custom item…</option>
                    {sampleProducts.map((sp) => (
                      <option key={sp.name} value={sp.name}>{sp.name}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    className="h-9 rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-700 outline-none focus:border-agri-500"
                    value={it.quantity}
                    onChange={(e) => updateItemLine(idx, 'quantity', e.target.value)}
                  />
                  <input
                    type="number"
                    min="0"
                    className="h-9 rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-700 outline-none focus:border-agri-500"
                    placeholder="₦ Price"
                    value={it.unitPrice}
                    onChange={(e) => updateItemLine(idx, 'unitPrice', e.target.value)}
                  />
                  <button
                    onClick={() => removeItemLine(idx)}
                    className="w-9 h-9 rounded-xl text-stone-400 hover:text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                    title="Remove line"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addItemLine}
                className="text-xs font-semibold text-agri-600 hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add item
              </button>
            </div>
          </Field>

          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Payment Method">
              <Input as="select" value={form.paymentMethod} onChange={(e) => setField('paymentMethod', e.target.value)}>
                {['cash', 'transfer', 'pos', 'ussd', 'credit'].map((m) => (
                  <option key={m} value={m}>{m.toUpperCase()}</option>
                ))}
              </Input>
            </Field>
            <Field label="Payment Status">
              <Input as="select" value={form.paymentStatus} onChange={(e) => setField('paymentStatus', e.target.value)}>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="partial">Partial</option>
              </Input>
            </Field>
            <Field label="Total">
              <div className="h-9 px-3.5 rounded-xl bg-stone-50 border border-stone-200 flex items-center font-bold text-stone-800">
                {naira(formSubtotal)}
              </div>
            </Field>
          </div>

          <Field label="Notes">
            <Input
              as="textarea"
              rows={2}
              value={form.notes}
              onChange={(e) => setField('notes', e.target.value)}
              placeholder="Optional notes about this order"
            />
          </Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!cancelling}
        title="Cancel this order?"
        message={`Order ${cancelling?.id} will be marked as cancelled and removed from active sales.`}
        confirmLabel="Cancel order"
        onConfirm={cancelOrder}
        onClose={() => setCancelling(null)}
      />
    </div>
  )
}
import { useMemo, useState } from 'react'
import { Truck, Plus, Boxes, CircleCheck, CircleX, ChevronRight, MapPin, Phone, User } from 'lucide-react'
import { useDeliveryStore, deliveryStatuses, driverNames } from '../store/deliveryStore'
import { useSalesStore } from '../store/salesStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  StatusBadge, SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira, dateOnly } from '../lib/format'

const emptyForm = {
  orderRef: '', customerName: '', customerAddress: '', customerPhone: '',
  deliveryFee: '', assignedDriver: '', scheduledDate: new Date().toISOString().split('T')[0], notes: '',
}

export default function Deliveries() {
  const deliveries = useDeliveryStore((s) => s.deliveries)
  const addDelivery = useDeliveryStore((s) => s.addDelivery)
  const updateDelivery = useDeliveryStore((s) => s.updateDelivery)
  const deleteDelivery = useDeliveryStore((s) => s.deleteDelivery)
  const advanceStatus = useDeliveryStore((s) => s.advanceStatus)
  const getStats = useDeliveryStore((s) => s.getStats)
  const stats = getStats()
  const orders = useSalesStore((s) => s.orders)
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [viewing, setViewing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const unfilledOrders = orders.filter(
    (o) => !deliveries.some((d) => d.orderRef === o.id) && o.status !== 'cancelled'
  )

  const filtered = useMemo(() => {
    let list = deliveries
    if (statusFilter !== 'all') list = list.filter((d) => d.status === statusFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (d) =>
          d.id.toLowerCase().includes(q) ||
          d.customerName.toLowerCase().includes(q) ||
          d.orderRef.toLowerCase().includes(q) ||
          d.assignedDriver.toLowerCase().includes(q)
      )
    }
    return list
  }, [deliveries, query, statusFilter])

  const setField = (f, v) => setForm((prev) => ({ ...prev, [f]: v }))

  const submit = () => {
    if (!form.customerName.trim()) {
      toast.error('Customer name is required')
      return
    }
    addDelivery(form)
    addNotification({
      type: 'delivery-update',
      title: 'Delivery scheduled',
      message: `${form.customerName} — ${dateOnly(form.scheduledDate)}`,
      link: '/admin/deliveries',
    })
    toast.success('Delivery created')
    setCreating(false)
    setForm(emptyForm)
  }

  const pickOrder = (orderId) => {
    const order = orders.find((o) => o.id === orderId)
    if (!order) return
    const customer = order.customer || {}
    setForm({
      ...emptyForm,
      orderRef: order.id,
      customerName: order.customerName || customer.name || customer.fullName || '',
      customerAddress: customer.address ? `${customer.address}, ${customer.city || ''}, ${customer.state || ''}` : '',
      customerPhone: order.customerContact || customer.phone || '',
      deliveryFee: order.deliveryFee || '',
    })
  }

  const moveForward = (d) => {
    advanceStatus(d.id)
    if (d.status === 'out-for-delivery') {
      addNotification({ type: 'delivery-update', title: 'Delivery completed', message: `${d.customerName} received their order` })
      toast.success('Marked as delivered')
    } else {
      toast.success('Status advanced')
    }
  }

  const statusBtn = (d) => {
    if (d.status === 'delivered' || d.status === 'failed' || d.status === 'cancelled') return null
    return (
      <button
        onClick={() => moveForward(d)}
        className="px-2 py-1 rounded-lg text-agri-700 bg-agri-50 hover:bg-agri-100 text-xs font-semibold transition-colors"
        title="Advance to next stage"
      >
        {d.status === 'out-for-delivery' ? 'Mark Delivered' : 'Advance'}
      </button>
    )
  }

  return (
    <div>
      <PageHeader
        icon={Truck}
        title="Deliveries"
        subtitle="Schedule, assign drivers and track every delivery"
        breadcrumb="Logistics"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>
            New Delivery
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Deliveries" value={stats.total} icon={Boxes} variant="info" hint="All time" />
        <StatCard label="Active Now" value={stats.activeDeliveries} icon={Truck} variant="warning" hint={`${stats.todayScheduled} scheduled today`} />
        <StatCard label="Delivered Today" value={stats.todayDelivered} icon={CircleCheck} variant="success" hint={`${stats.delivered} delivered all-time`} />
        <StatCard label="Fees Collected" value={naira(stats.totalFees)} icon={Truck} variant="purple" hint={`${naira(stats.pendingFees)} still pending`} />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Search deliveries..." className="sm:max-w-xs" />
            <div className="flex items-center gap-1.5 text-xs flex-wrap">
              {['all', 'pending', 'assigned', 'picked-up', 'out-for-delivery', 'delivered', 'failed', 'cancelled'].map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
                    statusFilter === s ? 'bg-agri-600 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {s.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        }
        emptyMessage="No deliveries yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>Create your first delivery</Button>}
        columns={[
          {
            key: 'delivery',
            label: 'Delivery',
            render: (d) => (
              <div>
                <p className="font-semibold text-stone-800">{d.id}</p>
                <p className="text-xs text-stone-400">{d.orderRef || 'No order ref'}</p>
              </div>
            ),
          },
          {
            key: 'customer',
            label: 'Customer',
            render: (d) => (
              <div className="min-w-0">
                <p className="font-medium text-stone-700 truncate">{d.customerName}</p>
                {d.customerPhone && <p className="text-xs text-stone-400">{d.customerPhone}</p>}
              </div>
            ),
          },
          {
            key: 'driver',
            label: 'Driver',
            render: (d) => <span className="text-stone-600">{d.assignedDriver || '—'}</span>,
          },
          {
            key: 'date',
            label: 'Scheduled',
            render: (d) => <span className="text-stone-500 text-xs whitespace-nowrap">{dateOnly(d.scheduledDate)}</span>,
          },
          {
            key: 'status',
            label: 'Status',
            render: (d) => <StatusBadge value={d.status} options={deliveryStatuses} />,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (d) => (
              <div className="flex items-center justify-end gap-1.5">
                {statusBtn(d)}
                <button
                  onClick={() => setViewing(d)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="View details"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleting(d)}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete"
                >
                  <CircleX className="w-4 h-4" />
                </button>
              </div>
            ),
          },
        ]}
      />

      {stats.driverStats.length > 0 && (
        <div className="mt-6 bg-white rounded-2xl border border-stone-100 shadow-card p-5">
          <h3 className="font-bold text-stone-800 mb-4">Driver Performance</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.driverStats.map(([driver, ds]) => (
              <div key={driver} className="p-4 rounded-xl bg-stone-50 border border-stone-100">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-8 rounded-lg bg-agri-100 text-agri-700 flex items-center justify-center"><User className="w-4 h-4" /></span>
                  <p className="font-semibold text-stone-800 text-sm">{driver}</p>
                </div>
                <div className="flex gap-4 text-xs text-stone-500">
                  <span><span className="font-bold text-stone-700">{ds.total}</span> total</span>
                  <span className="text-emerald-600"><span className="font-bold">{ds.delivered}</span> delivered</span>
                  <span className="text-amber-600"><span className="font-bold">{ds.pending}</span> in transit</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="New Delivery"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button icon={Truck} onClick={submit}>Create Delivery</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Link to Order" hint={unfilledOrders.length > 0 ? 'Choose an order to auto-fill customer details' : 'No unassigned orders — fill details manually'}>
            {unfilledOrders.length > 0 ? (
              <select
                className="w-full h-9 rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-700 outline-none focus:border-agri-500"
                value={form.orderRef}
                onChange={(e) => pickOrder(e.target.value)}
              >
                <option value="">No order link</option>
                {unfilledOrders.map((o) => (
                  <option key={o.id} value={o.id}>{o.id} — {o.customerName || 'Walk-in'}</option>
                ))}
              </select>
            ) : (
              <Input value={form.orderRef} onChange={(e) => setField('orderRef', e.target.value)} placeholder="Order reference (optional)" />
            )}
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Customer Name" required>
              <Input value={form.customerName} onChange={(e) => setField('customerName', e.target.value)} placeholder="e.g. Chioma Okafor" autoFocus />
            </Field>
            <Field label="Customer Phone">
              <Input value={form.customerPhone} onChange={(e) => setField('customerPhone', e.target.value)} placeholder="e.g. 08031234567" />
            </Field>
          </div>
          <Field label="Delivery Address">
            <Input value={form.customerAddress} onChange={(e) => setField('customerAddress', e.target.value)} placeholder="House number, street, city, state" />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Delivery Fee (₦)">
              <Input type="number" min="0" value={form.deliveryFee} onChange={(e) => setField('deliveryFee', e.target.value)} placeholder="e.g. 1500" />
            </Field>
            <Field label="Scheduled Date">
              <Input type="date" value={form.scheduledDate} onChange={(e) => setField('scheduledDate', e.target.value)} />
            </Field>
          </div>
          <Field label="Assigned Driver">
            <Input as="select" value={form.assignedDriver} onChange={(e) => setField('assignedDriver', e.target.value)}>
              <option value="">Unassigned</option>
              {driverNames.map((d) => <option key={d} value={d}>{d}</option>)}
            </Input>
          </Field>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={form.notes} onChange={(e) => setField('notes', e.target.value)} placeholder="Gate code, landmarks, special instructions..." />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? `Delivery ${viewing.id}` : ''}
        size="lg"
        footer={
          viewing && (
            <>
              {viewing.status === 'pending' && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={User}
                  onClick={() => {
                    const nextDriver = driverNames.find((d) => d !== viewing.assignedDriver) || driverNames[0]
                    updateDelivery(viewing.id, { assignedDriver: nextDriver, status: 'assigned' })
                    toast.success('Driver assigned')
                    setViewing(null)
                  }}
                >
                  Assign Driver
                </Button>
              )}
              {['assigned', 'picked-up', 'out-for-delivery'].includes(viewing.status) && (
                <Button size="sm" icon={CircleCheck} onClick={() => { moveForward(viewing); setViewing(null) }}>
                  Advance Status
                </Button>
              )}
            </>
          )
        }
      >
        {viewing && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <StatusBadge value={viewing.status} options={deliveryStatuses} />
              {viewing.assignedDriver && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                  <User className="w-3 h-3" /> {viewing.assignedDriver}
                </span>
              )}
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2">
                <User className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                <span className="text-stone-700">{viewing.customerName}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                <span className="text-stone-600">{viewing.customerPhone || 'No phone on file'}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-stone-300 mt-0.5 shrink-0" />
                <span className="text-stone-600">{viewing.customerAddress || 'No address on file'}</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm bg-stone-50 rounded-xl p-4">
              <div>
                <p className="text-xs text-stone-400 mb-0.5">Order reference</p>
                <p className="font-semibold text-stone-700">{viewing.orderRef || '—'}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 mb-0.5">Delivery fee</p>
                <p className="font-semibold text-stone-700">{naira(viewing.deliveryFee)}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 mb-0.5">Scheduled</p>
                <p className="font-semibold text-stone-700">{dateOnly(viewing.scheduledDate)}</p>
              </div>
              <div>
                <p className="text-xs text-stone-400 mb-0.5">Delivered</p>
                <p className="font-semibold text-stone-700">{viewing.deliveredDate ? dateOnly(viewing.deliveredDate) : '—'}</p>
              </div>
            </div>

            {viewing.notes && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-sm text-amber-800">
                <p className="text-xs font-semibold uppercase tracking-wider mb-1">Notes</p>
                {viewing.notes}
              </div>
            )}
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete delivery?"
        message={`Delivery ${deleting?.id} for ${deleting?.customerName} will be permanently removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteDelivery(deleting.id)
          toast.success('Delivery deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
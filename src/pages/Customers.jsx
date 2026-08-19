import { useMemo, useState } from 'react'
import { Users, Plus, UserCheck, Banknote, ShoppingCart, Star, Phone, Mail, MapPin, Eye, Trash2 } from 'lucide-react'
import { useCustomerStore, accountStatuses, sampleCustomers } from '../store/customerStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  StatusBadge, SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira, dateOnly } from '../lib/format'

const emptyForm = { name: '', phone: '', email: '', address: '', notes: '' }

export default function Customers() {
  const customers = useCustomerStore((s) => s.customers)
  const addCustomer = useCustomerStore((s) => s.addCustomer)
  const updateCustomer = useCustomerStore((s) => s.updateCustomer)
  const deleteCustomer = useCustomerStore((s) => s.deleteCustomer)
  const getEnriched = useCustomerStore((s) => s.getEnrichedCustomers)
  const getStats = useCustomerStore((s) => s.getStats)
  const stats = getStats()

  const enriched = getEnriched()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [viewing, setViewing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    let list = enriched
    if (statusFilter !== 'all') list = list.filter((c) => c.accountStatus === statusFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.email || '').toLowerCase().includes(q) ||
          (c.phone || '').toLowerCase().includes(q)
      )
    }
    return list
  }, [enriched, query, statusFilter])

  const submit = () => {
    if (!form.name.trim()) {
      toast.error('Customer name is required')
      return
    }
    addCustomer({
      name: form.name,
      phone: form.phone,
      email: form.email,
      addresses: form.address ? [{ id: 'ADDR-' + Date.now().toString(36).toUpperCase(), address: form.address }] : [],
      notes: form.notes,
    })
    toast.success('Customer added')
    setCreating(false)
    setForm(emptyForm)
  }

  const toggleStatus = (c) => {
    const next = c.accountStatus === 'active' ? 'inactive' : 'active'
    updateCustomer(c.id, { accountStatus: next })
    toast.success(`${c.name} ${next === 'active' ? 'reactivated' : 'deactivated'}`)
  }

  return (
    <div>
      <PageHeader
        icon={Users}
        title="Customers"
        subtitle="Your farm's customer base — profiles, orders and spending"
        breadcrumb="Customers"
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={Plus}
              onClick={() => {
                sampleCustomers.forEach((sc) => {
                  if (!customers.some((c) => c.name.toLowerCase() === sc.name.toLowerCase())) {
                    addCustomer(sc)
                  }
                })
                toast.success('Sample customers added')
              }}
            >
              Load Samples
            </Button>
            <Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>
              Add Customer
            </Button>
          </>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Customers" value={stats.totalCustomers} icon={Users} variant="info" hint={`${stats.activeCustomers} active accounts`} />
        <StatCard label="Lifetime Revenue" value={naira(stats.totalRevenue)} icon={Banknote} variant="success" hint={`${stats.totalOrders} orders placed`} />
        <StatCard label="Avg Spend" value={naira(stats.avgSpent)} icon={ShoppingCart} variant="purple" hint="Per customer" />
        <StatCard label="Repeat Buyers" value={stats.withOrders} icon={UserCheck} variant="warning" hint="Placed at least one order" />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Search by name, email, phone..." className="sm:max-w-xs" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 px-3 text-sm rounded-xl border border-stone-200 bg-white text-stone-600 outline-none focus:border-agri-500"
            >
              <option value="all">All statuses</option>
              {accountStatuses.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        }
        emptyMessage="No customers yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>Add your first customer</Button>}
        columns={[
          {
            key: 'customer',
            label: 'Customer',
            render: (c) => (
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-agri-100 text-agri-700 flex items-center justify-center font-bold shrink-0">
                  {c.name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-800 truncate">{c.name}</p>
                  <p className="text-xs text-stone-400 truncate">{c.phone || c.email || '—'}</p>
                </div>
              </div>
            ),
          },
          {
            key: 'orders',
            label: 'Orders',
            render: (c) => <span className="font-semibold text-stone-700">{c.totalOrders}</span>,
          },
          {
            key: 'spent',
            label: 'Total Spent',
            render: (c) => <span className="font-semibold text-stone-800 whitespace-nowrap">{naira(c.totalSpent)}</span>,
          },
          {
            key: 'lastOrder',
            label: 'Last Order',
            render: (c) => (
              <span className="text-stone-500 text-xs">{c.lastOrder ? dateOnly(c.lastOrder) : 'Never'}</span>
            ),
          },
          {
            key: 'favorites',
            label: 'Favorites',
            render: (c) => (
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-600 text-sm">{(c.favoriteItems || []).length || 0}</span>
              </div>
            ),
          },
          {
            key: 'status',
            label: 'Status',
            render: (c) => <StatusBadge value={c.accountStatus || 'active'} options={accountStatuses} />,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (c) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => setViewing(c)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="View profile"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleStatus(c)}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                  title={c.accountStatus === 'active' ? 'Deactivate' : 'Reactivate'}
                >
                  <UserCheck className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleting(c)}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
          },
        ]}
      />

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Add Customer"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={submit}>Add Customer</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Full Name" required>
            <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Chioma Okafor" autoFocus />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Phone">
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="e.g. 08031234567" />
            </Field>
            <Field label="Email">
              <Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="e.g. chioma@email.com" />
            </Field>
          </div>
          <Field label="Address">
            <Input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Delivery address" />
          </Field>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Preferences, payment habits, special needs..." />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing?.name}
        size="lg"
      >
        {viewing && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <StatusBadge value={viewing.accountStatus || 'active'} options={accountStatuses} />
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">
                <ShoppingCart className="w-3 h-3" /> {viewing.totalOrders} orders
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-purple-50 text-purple-700">
                <Banknote className="w-3 h-3" /> {naira(viewing.totalSpent)}
              </span>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-stone-300 shrink-0" />
                <span className="text-stone-600">{viewing.phone || '—'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-stone-300 shrink-0" />
                <span className="text-stone-600">{viewing.email || '—'}</span>
              </div>
              {(viewing.addresses || []).map((a) => (
                <div key={a.id} className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-stone-300 shrink-0" />
                  <span className="text-stone-600">{a.address || a}</span>
                </div>
              ))}
              {(!viewing.addresses || viewing.addresses.length === 0) && (
                <p className="text-xs text-stone-400">No saved addresses</p>
              )}
            </div>

            {viewing.favoriteItems && viewing.favoriteItems.length > 0 && (
              <div>
                <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Favourite products</h4>
                <div className="flex flex-wrap gap-2">
                  {viewing.favoriteItems.map((f, i) => (
                    <span key={i} className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-medium">{f}</span>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-stone-400">
              Customer since {dateOnly(viewing.createdAt)} · Last order {viewing.lastOrder ? dateOnly(viewing.lastOrder) : 'never'}
            </p>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete customer?"
        message={`${deleting?.name}'s profile and history will be permanently removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteCustomer(deleting.id)
          toast.success('Customer deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
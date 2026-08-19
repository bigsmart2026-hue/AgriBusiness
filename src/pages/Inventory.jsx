import { useMemo, useState } from 'react'
import { Boxes, Plus, Minus, Ban, Package, CircleAlert, TrendingDown } from 'lucide-react'
import { useInventoryStore } from '../store/inventoryStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  SearchInput,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira } from '../lib/format'
import { productImage } from '../lib/productImages'

const levelOptions = [
  { value: 'in-stock', label: 'In Stock', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'low-stock', label: 'Low Stock', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'out-of-stock', label: 'Out of Stock', color: 'text-red-700', bg: 'bg-red-100' },
]

const level = (i) => (i.stockQuantity === 0 ? 'out-of-stock' : i.stockQuantity <= i.minimumStock ? 'low-stock' : 'in-stock')

export default function Inventory() {
  const items = useInventoryStore((s) => s.items)
  const movements = useInventoryStore((s) => s.movements)
  const addStock = useInventoryStore((s) => s.addStock)
  const removeStock = useInventoryStore((s) => s.removeStock)
  const adjustStock = useInventoryStore((s) => s.adjustStock)
  const recordDamage = useInventoryStore((s) => s.recordDamage)
  const recordLoss = useInventoryStore((s) => s.recordLoss)
  const recordMortality = useInventoryStore((s) => s.recordMortality)
  const getStats = useInventoryStore((s) => s.getStats)
  const stats = getStats()
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [levelFilter, setLevelFilter] = useState('all')
  const [actionItem, setActionItem] = useState(null)
  const [actionType, setActionType] = useState('add')
  const [qty, setQty] = useState('')
  const [note, setNote] = useState('')

  const filtered = useMemo(() => {
    let list = items
    if (levelFilter !== 'all') list = list.filter((i) => level(i) === levelFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
    }
    return list
  }, [items, query, levelFilter])

  const openAction = (item, type) => {
    setActionItem(item)
    setActionType(type)
    setQty('')
    setNote('')
  }

  const submit = () => {
    if (!actionItem || !Number(qty) || Number(qty) <= 0) {
      toast.error('Enter a valid quantity')
      return
    }
    const n = Number(qty)
    const item = actionItem
    switch (actionType) {
      case 'add':
        addStock(item.id, n, note)
        toast.success(`Added ${n} ${item.unit}(s)`)
        break
      case 'remove':
        removeStock(item.id, n, note)
        toast.success(`Removed ${n} ${item.unit}(s)`)
        break
      case 'set':
        adjustStock(item.id, n, note)
        toast.success(`Set to ${n} ${item.unit}(s)`)
        break
      case 'damage':
        recordDamage(item.id, n, note)
        toast.success('Damage recorded')
        break
      case 'loss':
        recordLoss(item.id, n, note)
        toast.success('Loss recorded')
        break
      case 'mortality':
        recordMortality(item.id, n, note)
        addNotification({
          type: 'mortality',
          title: 'Mortality recorded',
          message: `${n} ${item.name} lost`,
          link: '/inventory',
        })
        toast.success('Mortality recorded')
        break
      default:
        break
    }
    setActionItem(null)
  }

  const titles = {
    add: 'Add Stock', remove: 'Remove Stock', set: 'Set Quantity',
    damage: 'Record Damage', loss: 'Record Loss', mortality: 'Record Mortality',
  }

  return (
    <div>
      <PageHeader
        icon={Boxes}
        title="Inventory"
        subtitle="Stock levels, movements and adjustments across the farm store"
        breadcrumb="Commerce"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setActionType('add'); setActionItem(items[0]); setQty(''); setNote('') }}>
            Add Stock
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Products" value={stats.totalItems} icon={Package} variant="info" hint="Tracked items" />
        <StatCard label="Stock Value" value={naira(stats.totalValue)} icon={Boxes} variant="success" hint="At selling price" />
        <StatCard label="Low Stock" value={stats.lowStock} icon={CircleAlert} variant="warning" hint="Needs restocking" />
        <StatCard label="Out of Stock" value={stats.outOfStock} icon={Ban} variant="danger" hint="Unavailable" />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Search products..." className="sm:max-w-xs" />
            <div className="flex items-center gap-1.5 text-xs">
              {['all', 'in-stock', 'low-stock', 'out-of-stock'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLevelFilter(l)}
                  className={`px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
                    levelFilter === l ? 'bg-agri-600 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {l.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        }
        emptyMessage="No products match"
        emptyAction={<Button size="sm" onClick={() => { setQuery(''); setLevelFilter('all') }}>Clear filters</Button>}
        columns={[
          {
            key: 'product',
            label: 'Product',
            render: (i) => (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                  <img
                    src={productImage(i)}
                    alt={i.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-800 truncate">{i.name}</p>
                  <p className="text-xs text-stone-400">{i.category} · min {i.minimumStock}</p>
                </div>
              </div>
            ),
          },
          {
            key: 'stock',
            label: 'Stock',
            render: (i) => (
              <span className="font-bold text-stone-800">
                {i.stockQuantity} <span className="text-xs text-stone-400 font-normal">{i.unit}(s)</span>
              </span>
            ),
          },
          {
            key: 'level',
            label: 'Level',
            render: (i) => (
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                (levelOptions.find((l) => l.value === level(i)) || {}).bg
              } ${(levelOptions.find((l) => l.value === level(i)) || {}).color}`}>
                {(levelOptions.find((l) => l.value === level(i)) || {}).label}
              </span>
            ),
          },
          {
            key: 'value',
            label: 'Value',
            render: (i) => <span className="text-stone-600 whitespace-nowrap">{naira(i.priceNum * i.stockQuantity)}</span>,
          },
          {
            key: 'updated',
            label: 'Updated',
            render: (i) => (
              <span className="text-stone-500 text-xs">
                {i.lastUpdated ? new Date(i.lastUpdated).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '—'}
              </span>
            ),
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (i) => (
              <div className="flex items-center justify-end gap-1.5">
                <button onClick={() => openAction(i, 'add')} className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors" title="Add stock">
                  <Plus className="w-4 h-4" />
                </button>
                <button onClick={() => openAction(i, 'remove')} className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors" title="Remove stock">
                  <Minus className="w-4 h-4" />
                </button>
                <button onClick={() => openAction(i, 'set')} className="p-1.5 rounded-lg text-sky-600 hover:bg-sky-50 transition-colors" title="Set quantity">
                  <TrendingDown className="w-4 h-4" />
                </button>
                {i.isLiveStock && (
                  <button onClick={() => openAction(i, 'mortality')} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors" title="Record mortality">
                    <Ban className="w-4 h-4" />
                  </button>
                )}
              </div>
            ),
          },
        ]}
      />

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-card p-5">
          <h3 className="font-bold text-stone-800 mb-4">Recent Movements</h3>
          {movements.length === 0 ? (
            <p className="text-sm text-stone-400 text-center py-8">No movements recorded yet</p>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-thin pr-1">
              {movements.slice(0, 15).map((m) => (
                <div key={m.id} className="flex items-start gap-3 text-sm">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    ['add'].includes(m.type) ? 'bg-emerald-100 text-emerald-600' :
                    m.type === 'adjust' ? 'bg-sky-100 text-sky-600' : 'bg-red-100 text-red-500'
                  }`}>
                    {m.type === 'add' ? <Plus className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-stone-700">
                      <span className="font-semibold capitalize">{m.type}</span> — {m.productName}
                      {m.cause ? ` (${m.cause})` : ''}
                    </p>
                    <p className="text-xs text-stone-400 mt-0.5">{m.previousStock} → {m.newStock}</p>
                  </div>
                  <span className="text-xs text-stone-400 shrink-0">
                    {new Date(m.timestamp).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-card p-5">
          <h3 className="font-bold text-stone-800 mb-4">Special Actions</h3>
          <div className="space-y-3 text-sm text-stone-600">
            <p><span className="font-semibold text-stone-800">Damage / Loss</span> — for broken eggs, spoilt produce or vanished items. Available in the record actions when stock is adjusted.</p>
            <p><span className="font-semibold text-stone-800">Mortality</span> — for live stock (chickens, fish, dogs). Deducted from store stock and flagged in notifications.</p>
            <p><span className="font-semibold text-stone-800">Transfers</span> — move stock between the store and farm pens (coming to this screen soon).</p>
            <div className="rounded-xl bg-stone-50 border border-stone-100 p-3 text-xs text-stone-500">
              <p className="font-semibold text-stone-600 mb-1">Tip</p>
              <p>Use <span className="font-medium">Set Quantity</span> after a physical stock count to reconcile what the system thinks you have with what's actually in the store.</p>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={!!actionItem}
        onClose={() => setActionItem(null)}
        title={actionItem ? `${titles[actionType]} — ${actionItem.name}` : ''}
        footer={
          <>
            <Button variant="secondary" onClick={() => setActionItem(null)}>Cancel</Button>
            <Button
              variant={['remove', 'damage', 'loss', 'mortality'].includes(actionType) ? 'danger' : 'primary'}
              onClick={submit}
            >
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Quantity" required>
            <Input type="number" min="0" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="e.g. 10" autoFocus />
          </Field>
          <Field label="Note (optional)">
            <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Reason or reference" />
          </Field>
          <p className="text-xs text-stone-400">
            Current stock: <span className="font-semibold text-stone-600">{actionItem?.stockQuantity} {actionItem?.unit}(s)</span>
          </p>
        </div>
      </Modal>
    </div>
  )
}
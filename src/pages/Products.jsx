import { useMemo, useState } from 'react'
import { Package, Plus, Boxes, CircleAlert, Ban, Eye, EyeOff, Minus } from 'lucide-react'
import { useInventoryStore } from '../store/inventoryStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  ConfirmDialog, StatusBadge, SearchInput, EmptyState,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira } from '../lib/format'
import { productImage } from '../lib/productImages'

const stockLevelOptions = [
  { value: 'in-stock', label: 'In Stock', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'low-stock', label: 'Low Stock', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'out-of-stock', label: 'Out of Stock', color: 'text-red-700', bg: 'bg-red-100' },
]

const stockLevel = (item) => {
  if (item.stockQuantity === 0) return 'out-of-stock'
  if (item.stockQuantity <= item.minimumStock) return 'low-stock'
  return 'in-stock'
}

export default function Products() {
  const items = useInventoryStore((s) => s.items)
  const movements = useInventoryStore((s) => s.movements)
  const addStock = useInventoryStore((s) => s.addStock)
  const removeStock = useInventoryStore((s) => s.removeStock)
  const adjustStock = useInventoryStore((s) => s.adjustStock)
  const updateItem = useInventoryStore((s) => s.updateItem)
  const getStats = useInventoryStore((s) => s.getStats)
  const stats = getStats()

  const [query, setQuery] = useState('')
  const [levelFilter, setLevelFilter] = useState('all')
  const [adjusting, setAdjusting] = useState(null)
  const [mode, setMode] = useState('add')
  const [qty, setQty] = useState('')
  const [note, setNote] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const filtered = useMemo(() => {
    let list = items
    if (levelFilter !== 'all') list = list.filter((i) => stockLevel(i) === levelFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
    }
    return list
  }, [items, query, levelFilter])

  const openAdjust = (item, m = 'add') => {
    setAdjusting(item)
    setMode(m)
    setQty('')
    setNote('')
  }

  const submitAdjust = () => {
    if (!adjusting || !Number(qty) || Number(qty) <= 0) {
      toast.error('Enter a valid quantity')
      return
    }
    const n = Number(qty)
    if (mode === 'add') {
      addStock(adjusting.id, n, note)
      toast.success(`Added ${n} to ${adjusting.name}`)
    } else if (mode === 'remove') {
      removeStock(adjusting.id, n, note)
      toast.success(`Removed ${n} from ${adjusting.name}`)
    } else if (mode === 'set') {
      adjustStock(adjusting.id, n, note)
      toast.success(`${adjusting.name} set to ${n}`)
    }
    setAdjusting(null)
  }

  const toggleAvailability = (item) => {
    updateItem(item.id, { isAvailable: !item.isAvailable, status: !item.isAvailable ? 'active' : 'inactive' })
    toast.success(`${item.name} ${item.isAvailable ? 'hidden from shop' : 'made available'}`)
  }

  const confirmHide = (item) => {
    if (!item.isAvailable) {
      toggleAvailability(item)
      return
    }
    setConfirmDelete(item)
  }

  return (
    <div>
      <PageHeader
        icon={Package}
        title="Products & Inventory"
        subtitle="Manage your farm shop catalogue and stock levels"
        breadcrumb="Inventory"
        actions={
          <Button size="sm" icon={Plus} onClick={() => openAdjust(filtered[0], 'set')}>
            Adjust Stock
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Products" value={stats.totalItems} icon={Package} variant="info" hint="Across all categories" />
        <StatCard label="Inventory Value" value={naira(stats.totalValue)} icon={Boxes} variant="success" hint="At current selling price" />
        <StatCard label="Low Stock" value={stats.lowStock} icon={CircleAlert} variant="warning" hint="At or below minimum level" />
        <StatCard label="Out of Stock" value={stats.outOfStock} icon={Ban} variant="danger" hint="Not available for sale" />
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
              placeholder="Search products or categories..."
              className="sm:max-w-xs"
            />
            <div className="flex items-center gap-1.5 text-xs">
              {['all', 'in-stock', 'low-stock', 'out-of-stock'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLevelFilter(l)}
                  className={`px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
                    levelFilter === l
                      ? 'bg-agri-600 text-white'
                      : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
                  }`}
                >
                  {l.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>
        }
        emptyMessage="No products match your filters"
        emptyAction={
          <Button size="sm" onClick={() => { setQuery(''); setLevelFilter('all') }}>
            Clear filters
          </Button>
        }
        columns={[
          {
            key: 'product',
            label: 'Product',
            render: (item) => (
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-stone-100 shrink-0">
                  <img
                    src={productImage(item)}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.style.visibility = 'hidden' }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-800 truncate">{item.name}</p>
                  <p className="text-xs text-stone-400">{item.category}</p>
                </div>
              </div>
            ),
          },
          {
            key: 'price',
            label: 'Price',
            render: (item) => (
              <span className="font-semibold text-stone-700 whitespace-nowrap">{naira(item.priceNum)}</span>
            ),
          },
          {
            key: 'stock',
            label: 'Stock',
            render: (item) => (
              <span className="font-semibold text-stone-800">
                {item.stockQuantity} <span className="text-xs text-stone-400 font-normal">{item.unit}(s)</span>
              </span>
            ),
          },
          {
            key: 'level',
            label: 'Level',
            render: (item) => (
              <StatusBadge value={stockLevel(item)} options={stockLevelOptions} />
            ),
          },
          {
            key: 'availability',
            label: 'Shop',
            render: (item) => (
              <span className={`text-xs font-semibold ${item.isAvailable ? 'text-emerald-600' : 'text-stone-400'}`}>
                {item.isAvailable ? 'Visible' : 'Hidden'}
              </span>
            ),
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (item) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => openAdjust(item, 'add')}
                  className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                  title="Add stock"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openAdjust(item, 'remove')}
                  className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-50 transition-colors"
                  title="Remove stock"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openAdjust(item, 'set')}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="Set exact quantity"
                >
                  <Boxes className="w-4 h-4" />
                </button>
                <button
                  onClick={() => confirmHide(item)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    item.isAvailable
                      ? 'text-stone-400 hover:text-red-600 hover:bg-red-50'
                      : 'text-emerald-600 hover:bg-emerald-50'
                  }`}
                  title={item.isAvailable ? 'Hide from shop' : 'Show in shop'}
                >
                  {item.isAvailable ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            ),
          },
        ]}
      />

      <div className="mt-6 grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-stone-100 shadow-card p-5">
          <h3 className="font-bold text-stone-800 mb-4">Recent Stock Movements</h3>
          {movements.length === 0 ? (
            <EmptyState message="No stock movements recorded yet" />
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto scrollbar-thin pr-1">
              {movements.slice(0, 12).map((m) => (
                <div key={m.id} className="flex items-start gap-3 text-sm">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      m.type === 'add' || m.type === 'transfer'
                        ? 'bg-emerald-100 text-emerald-600'
                        : m.type === 'adjust'
                          ? 'bg-sky-100 text-sky-600'
                          : 'bg-red-100 text-red-500'
                    }`}
                  >
                    {m.type === 'add' || m.type === 'transfer' ? (
                      <Plus className="w-3.5 h-3.5" />
                    ) : m.type === 'adjust' ? (
                      <Boxes className="w-3.5 h-3.5" />
                    ) : (
                      <Minus className="w-3.5 h-3.5" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-stone-700">
                      <span className="font-semibold capitalize">{m.type}</span> — {m.productName}
                    </p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {m.previousStock} → {m.newStock} {m.note ? `· ${m.note}` : ''}
                    </p>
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
          <h3 className="font-bold text-stone-800 mb-4">Movement Guide</h3>
          <div className="space-y-3 text-sm text-stone-600">
            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0"><Plus className="w-3.5 h-3.5" /></span>
              <p><span className="font-semibold text-stone-800">Add stock</span> — new deliveries, produce, or batches arriving at the farm store.</p>
            </div>
            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-lg bg-red-100 text-red-500 flex items-center justify-center shrink-0"><Minus className="w-3.5 h-3.5" /></span>
              <p><span className="font-semibold text-stone-800">Remove stock</span> — damaged, lost, expired, or consumed stock. Use the exact quantity tool for corrections.</p>
            </div>
            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0"><Boxes className="w-3.5 h-3.5" /></span>
              <p><span className="font-semibold text-stone-800">Set quantity</span> — reconcile stock after a physical count to match reality.</p>
            </div>
            <p className="text-xs text-stone-400 pt-2">
              Every change is recorded in the movement log so you always know what happened and when.
            </p>
          </div>
        </div>
      </div>

      <Modal
        open={!!adjusting}
        onClose={() => setAdjusting(null)}
        title={adjusting ? `${mode === 'add' ? 'Add stock' : mode === 'remove' ? 'Remove stock' : 'Set exact quantity'} — ${adjusting.name}` : ''}
        footer={
          <>
            <Button variant="secondary" onClick={() => setAdjusting(null)}>Cancel</Button>
            <Button onClick={submitAdjust}>Save</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Quantity" required>
            <Input
              type="number"
              min="0"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
              placeholder={mode === 'set' ? 'New stock quantity' : 'Quantity'}
              autoFocus
            />
          </Field>
          <Field label="Note (optional)">
            <Input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={`e.g. ${mode === 'add' ? 'New delivery from supplier' : mode === 'remove' ? 'Damaged during handling' : 'After physical count'}`}
            />
          </Field>
          <p className="text-xs text-stone-400">
            Current stock: <span className="font-semibold text-stone-600">{adjusting?.stockQuantity} {adjusting?.unit}(s)</span>
            {mode === 'set' && <> → will become <span className="font-semibold text-stone-600">{qty || 0}</span></>}
          </p>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!confirmDelete}
        title="Hide from shop?"
        message={`"${confirmDelete?.name}" will no longer appear in the storefront for customers. You can restore it anytime.`}
        confirmLabel="Hide product"
        onConfirm={() => toggleAvailability(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
      />
    </div>
  )
}
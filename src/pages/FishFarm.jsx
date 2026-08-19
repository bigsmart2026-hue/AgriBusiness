import { useMemo, useState } from 'react'
import { Fish, Plus, Waves, FishSymbol, Skull, Boxes, RotateCcw, Scale, Trash2 } from 'lucide-react'
import { useFishStore } from '../store/fishStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  Badge, SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'

const statusOptions = [
  { value: 'Growing', label: 'Growing', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'Ready for Harvest', label: 'Ready for Harvest', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'Depleted', label: 'Depleted', color: 'text-stone-600', bg: 'bg-stone-100' },
]

const emptyForm = { name: '', initialStock: '', averageWeight: '', pricePerKg: '', harvestStatus: 'Growing', notes: '' }

export default function FishFarm() {
  const ponds = useFishStore((s) => s.ponds)
  const addPond = useFishStore((s) => s.addPond)
  const recordHarvest = useFishStore((s) => s.recordHarvest)
  const recordMortality = useFishStore((s) => s.recordMortality)
  const restockPond = useFishStore((s) => s.restockPond)
  const deletePond = useFishStore((s) => s.deletePond)
  const getStats = useFishStore((s) => s.getStats)
  const stats = getStats()
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [action, setAction] = useState(null)
  const [actionQty, setActionQty] = useState('')
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return ponds
    const q = query.toLowerCase()
    return ponds.filter((p) => p.name.toLowerCase().includes(q) || p.pondId.toLowerCase().includes(q))
  }, [ponds, query])

  const submitCreate = () => {
    if (!form.name.trim() || !Number(form.initialStock)) {
      toast.error('Pond name and initial stock are required')
      return
    }
    addPond({
      ...form,
      initialStock: Number(form.initialStock),
      averageWeight: Number(form.averageWeight) || 0,
      pricePerKg: Number(form.pricePerKg) || 0,
    })
    addNotification({
      type: 'system',
      title: 'New pond created',
      message: `${form.name} stocked with ${form.initialStock} fish`,
      link: '/admin/fish-farm',
    })
    toast.success('Pond created')
    setCreating(false)
    setForm(emptyForm)
  }

  const submitAction = () => {
    if (!action || !Number(actionQty) || Number(actionQty) <= 0) {
      toast.error('Enter a valid quantity')
      return
    }
    const q = Number(actionQty)
    if (action.type === 'harvest') {
      recordHarvest(action.pond.pondId, q, action.weight)
      toast.success(`Harvested ${q} from ${action.pond.name}`)
    } else if (action.type === 'mortality') {
      recordMortality(action.pond.pondId, q)
      addNotification({
        type: 'mortality',
        title: 'Mortality recorded',
        message: `${q} fish lost in ${action.pond.name}`,
        link: '/admin/fish-farm',
      })
      toast.success('Mortality recorded')
    } else if (action.type === 'restock') {
      restockPond(action.pond.pondId, q)
      toast.success(`Restocked ${action.pond.name} with ${q} fish`)
    }
    setAction(null)
    setActionQty('')
  }

  return (
    <div>
      <PageHeader
        icon={Fish}
        title="Fish Farm"
        subtitle="Monitor your ponds, stock levels and harvests"
        breadcrumb="Farming"
        actions={
          <Button size="sm" icon={Plus} onClick={() => setCreating(true)}>
            Add Pond
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Ponds" value={stats.total} icon={Waves} variant="info" hint={`${stats.growing} actively growing`} />
        <StatCard label="Fish in Water" value={stats.totalFish.toLocaleString()} icon={FishSymbol} variant="success" hint="Estimated current stock" />
        <StatCard label="Sold to Date" value={stats.totalSold.toLocaleString()} icon={Boxes} variant="purple" hint="Across all harvests" />
        <StatCard label="Total Mortality" value={stats.totalMortality.toLocaleString()} icon={Skull} variant="danger" hint="Since stocking" />
      </div>

      <DataTable
        pagination
        pageSize={8}
        data={filtered}
        toolbar={
          <SearchInput value={query} onChange={setQuery} placeholder="Search ponds..." className="sm:max-w-xs" />
        }
        emptyMessage="No ponds yet — add your first pond to start tracking"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => setCreating(true)}>Add Pond</Button>}
        columns={[
          {
            key: 'pond',
            label: 'Pond',
            render: (p) => (
              <div>
                <p className="font-semibold text-stone-800">{p.name}</p>
                <p className="text-xs text-stone-400">{p.pondId}</p>
              </div>
            ),
          },
          {
            key: 'stock',
            label: 'Current Stock',
            render: (p) => (
              <span className="font-semibold text-stone-800">{p.estimatedCurrentStock.toLocaleString()}</span>
            ),
          },
          {
            key: 'sold',
            label: 'Sold',
            render: (p) => <span className="text-stone-600">{p.soldQuantity.toLocaleString()}</span>,
          },
          {
            key: 'mortality',
            label: 'Mortality',
            render: (p) => <span className="text-red-600">{p.mortality.toLocaleString()}</span>,
          },
          {
            key: 'avgWeight',
            label: 'Avg Weight',
            render: (p) => (
              <span className="text-stone-600">{p.averageWeight ? `${p.averageWeight}kg` : '—'}</span>
            ),
          },
          {
            key: 'status',
            label: 'Status',
            render: (p) => <Badge color={(statusOptions.find((s) => s.value === p.harvestStatus) || {}).color || 'text-stone-600'} bg={(statusOptions.find((s) => s.value === p.harvestStatus) || {}).bg || 'bg-stone-100'}>{p.harvestStatus}</Badge>,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (p) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => setAction({ type: 'harvest', pond: p })}
                  className="px-2 py-1 rounded-lg text-emerald-600 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                  title="Record harvest"
                >
                  Harvest
                </button>
                <button
                  onClick={() => setAction({ type: 'restock', pond: p })}
                  className="p-1.5 rounded-lg text-sky-600 hover:bg-sky-50 transition-colors"
                  title="Restock"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setAction({ type: 'mortality', pond: p })}
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
                  title="Record mortality"
                >
                  <Skull className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleting(p)}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete pond"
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
        title="Add New Pond"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={submitCreate}>Create Pond</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Pond Name" required>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Pond 1 — Catfish Grow-out"
              autoFocus
            />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Initial Stock (fish)" required>
              <Input
                type="number"
                min="0"
                value={form.initialStock}
                onChange={(e) => setForm({ ...form, initialStock: e.target.value })}
                placeholder="e.g. 500"
              />
            </Field>
            <Field label="Average Weight (kg)">
              <Input
                type="number"
                step="0.1"
                min="0"
                value={form.averageWeight}
                onChange={(e) => setForm({ ...form, averageWeight: e.target.value })}
                placeholder="e.g. 1.2"
              />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Price per Kg (₦)">
              <Input
                type="number"
                min="0"
                value={form.pricePerKg}
                onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })}
                placeholder="e.g. 2500"
              />
            </Field>
            <Field label="Status">
              <Input as="select" value={form.harvestStatus} onChange={(e) => setForm({ ...form, harvestStatus: e.target.value })}>
                <option value="Growing">Growing</option>
                <option value="Ready for Harvest">Ready for Harvest</option>
              </Input>
            </Field>
          </div>
          <Field label="Notes">
            <Input
              as="textarea"
              rows={2}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Feeding plan, supplier, water quality notes..."
            />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!action}
        onClose={() => setAction(null)}
        title={
          action
            ? action.type === 'harvest'
              ? `Harvest — ${action.pond.name}`
              : action.type === 'restock'
                ? `Restock — ${action.pond.name}`
                : `Mortality — ${action.pond.name}`
            : ''
        }
        footer={
          <>
            <Button variant="secondary" onClick={() => setAction(null)}>Cancel</Button>
            <Button
              variant={action?.type === 'mortality' ? 'danger' : 'primary'}
              onClick={submitAction}
              icon={action?.type === 'harvest' ? Scale : Boxes}
            >
              Save
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field
            label={action?.type === 'harvest' ? 'Quantity Harvested' : action?.type === 'restock' ? 'Quantity Added' : 'Number of Fish Lost'}
            required
          >
            <Input
              type="number"
              min="0"
              value={actionQty}
              onChange={(e) => setActionQty(e.target.value)}
              placeholder="e.g. 40"
              autoFocus
            />
          </Field>
          {action?.type === 'harvest' && (
            <Field label="Average Weight of Harvest (kg)">
              <Input
                type="number"
                step="0.1"
                min="0"
                value={action.weight || ''}
                onChange={(e) => setAction({ ...action, weight: e.target.value })}
                placeholder="e.g. 1.5"
              />
            </Field>
          )}
          <p className="text-xs text-stone-400">
            Current stock: <span className="font-semibold text-stone-600">{action?.pond.estimatedCurrentStock.toLocaleString()}</span> fish
          </p>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete pond?"
        message={`"${deleting?.name}" and its records will be permanently removed.`}
        confirmLabel="Delete pond"
        onConfirm={() => {
          deletePond(deleting.pondId)
          toast.success('Pond deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
import { useMemo, useState } from 'react'
import { Egg, Plus, TrendingUp, Package, Trash2, CalendarDays, Droplets } from 'lucide-react'
import { useEggStore } from '../store/eggStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'

const emptyRecord = {
  produced: '', sold: '', damaged: '', pricePerCrate: '', pricePerTray: '', notes: '',
}

export default function EggProduction() {
  const records = useEggStore((s) => s.records)
  const openingStock = useEggStore((s) => s.openingStock)
  const setOpeningStock = useEggStore((s) => s.setOpeningStock)
  const addDailyRecord = useEggStore((s) => s.addDailyRecord)
  const deleteRecord = useEggStore((s) => s.deleteRecord)
  const getStats = useEggStore((s) => s.getStats)
  const stats = getStats()
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyRecord)
  const [openingModal, setOpeningModal] = useState(false)
  const [openingValue, setOpeningValue] = useState(String(openingStock || ''))
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return records
    const q = query.toLowerCase()
    return records.filter((r) => r.date.includes(q) || (r.notes || '').toLowerCase().includes(q))
  }, [records, query])

  const submit = () => {
    const produced = Number(form.produced)
    const sold = Number(form.sold || 0)
    const damaged = Number(form.damaged || 0)
    if (!produced) {
      toast.error('Enter eggs produced today')
      return
    }
    addDailyRecord({ ...form, produced, sold, damaged })
    addNotification({
      type: 'system',
      title: 'Egg production recorded',
      message: `${produced} eggs collected today`,
      link: '/egg-production',
    })
    toast.success('Daily record saved')
    setCreating(false)
    setForm(emptyRecord)
  }

  const saveOpening = () => {
    setOpeningStock(Number(openingValue) || 0)
    toast.success('Opening stock updated')
    setOpeningModal(false)
  }

  return (
    <div>
      <PageHeader
        icon={Egg}
        title="Egg Production"
        subtitle="Track daily egg collection, sales and damage"
        breadcrumb="Farming"
        actions={
          <>
            <Button variant="secondary" size="sm" icon={CalendarDays} onClick={() => { setOpeningValue(String(openingStock || '')); setOpeningModal(true) }}>
              Opening Stock
            </Button>
            <Button size="sm" icon={Plus} onClick={() => { setForm(emptyRecord); setCreating(true) }}>
              Record Today
            </Button>
          </>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Current Stock" value={stats.currentStock.toLocaleString()} icon={Package} variant="info" hint={`${openingStock.toLocaleString()} opening stock`} />
        <StatCard label="Today Collected" value={stats.todayProduced.toLocaleString()} icon={Egg} variant="success" hint="Eggs laid today" />
        <StatCard label="Total Sold" value={stats.totalSold.toLocaleString()} icon={TrendingUp} variant="purple" hint="All time" />
        <StatCard label="Total Damaged" value={stats.totalDamaged.toLocaleString()} icon={Droplets} variant="danger" hint="All time" />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={<SearchInput value={query} onChange={setQuery} placeholder="Search by date or notes..." className="sm:max-w-xs" />}
        emptyMessage="No production records yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setForm(emptyRecord); setCreating(true) }}>Record your first day</Button>}
        columns={[
          {
            key: 'date',
            label: 'Date',
            render: (r) => {
              const isToday = r.date === new Date().toISOString().split('T')[0]
              return (
                <div>
                  <p className="font-semibold text-stone-800">{r.date}</p>
                  {isToday && <span className="text-[10px] font-semibold text-agri-600 uppercase">Today</span>}
                </div>
              )
            },
          },
          {
            key: 'produced',
            label: 'Produced',
            render: (r) => <span className="font-semibold text-stone-800">{r.produced.toLocaleString()}</span>,
          },
          {
            key: 'sold',
            label: 'Sold',
            render: (r) => <span className="text-stone-600">{r.sold.toLocaleString()}</span>,
          },
          {
            key: 'damaged',
            label: 'Damaged',
            render: (r) => <span className="text-red-600">{r.damaged.toLocaleString()}</span>,
          },
          {
            key: 'available',
            label: 'Available',
            render: (r) => (
              <span className="font-medium text-emerald-600">{Math.max(0, r.available).toLocaleString()}</span>
            ),
          },
          {
            key: 'price',
            label: 'Price/Crate',
            render: (r) => (
              <span className="text-stone-600 whitespace-nowrap">
                {r.pricePerCrate ? `₦${Number(r.pricePerCrate).toLocaleString()}` : '—'}
              </span>
            ),
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (r) => (
              <button
                onClick={() => setDeleting(r)}
                className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                title="Delete record"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            ),
          },
        ]}
      />

      <Modal
        open={creating}
        onClose={() => setCreating(false)}
        title="Daily Egg Record"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={submit}>Save Record</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Produced" required>
              <Input type="number" min="0" value={form.produced} onChange={(e) => setForm({ ...form, produced: e.target.value })} placeholder="e.g. 480" autoFocus />
            </Field>
            <Field label="Sold">
              <Input type="number" min="0" value={form.sold} onChange={(e) => setForm({ ...form, sold: e.target.value })} placeholder="e.g. 120" />
            </Field>
            <Field label="Damaged">
              <Input type="number" min="0" value={form.damaged} onChange={(e) => setForm({ ...form, damaged: e.target.value })} placeholder="e.g. 6" />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Price per Crate (₦)" hint="Optional — used for revenue estimates">
              <Input type="number" min="0" value={form.pricePerCrate} onChange={(e) => setForm({ ...form, pricePerCrate: e.target.value })} placeholder="e.g. 1800" />
            </Field>
            <Field label="Price per Tray (₦)">
              <Input type="number" min="0" value={form.pricePerTray} onChange={(e) => setForm({ ...form, pricePerTray: e.target.value })} placeholder="e.g. 1200" />
            </Field>
          </div>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Housing block, feed issues, buyers..." />
          </Field>
          <p className="text-xs text-stone-400">
            Auto-calculated available today: <span className="font-semibold text-stone-600">
              {Math.max(0, (Number(form.produced) || 0) - (Number(form.sold) || 0) - (Number(form.damaged) || 0))}
            </span> eggs
          </p>
        </div>
      </Modal>

      <Modal
        open={openingModal}
        onClose={() => setOpeningModal(false)}
        title="Opening Stock"
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpeningModal(false)}>Cancel</Button>
            <Button onClick={saveOpening}>Save</Button>
          </>
        }
      >
        <Field label="Opening Stock (eggs)" hint="Eggs already on hand before daily records began">
          <Input type="number" min="0" value={openingValue} onChange={(e) => setOpeningValue(e.target.value)} autoFocus />
        </Field>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete record?"
        message={`The egg record for ${deleting?.date} will be permanently removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteRecord(deleting.id)
          toast.success('Record deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
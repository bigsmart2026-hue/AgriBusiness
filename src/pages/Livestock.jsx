import { useMemo, useState } from 'react'
import {
  Egg, Plus, Layers, Skull, PieChart, Trash2, Archive, Eye,
} from 'lucide-react'
import {
  useLivestockStore, speciesOptions, movementTypes,
  healthOptions, feedingOptions, vaccinationOptions, genderOptions,
} from '../store/liveStockStore'
import { useHealthStore } from '../store/healthStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  StatusBadge, SearchInput, ConfirmDialog, EmptyState, Badge,
} from '../components/ui'
import { toast } from '../lib/toast'

const statusOptions = [
  { value: 'active', label: 'Active', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'closed', label: 'Closed', color: 'text-stone-500', bg: 'bg-stone-100' },
]

const emptyForm = {
  batchRef: '', species: 'broiler', breed: '', gender: 'mixed', initialStock: '',
  dateAcquired: new Date().toISOString().split('T')[0], dateHatched: '',
  location: '', healthStatus: 'good', feedingStatus: 'on-feed',
  vaccinationStatus: 'up-to-date', notes: '',
}

const emptyMovement = { type: 'sold', quantity: '', reason: '', date: new Date().toISOString().split('T')[0], notes: '' }

export default function Livestock() {
  const batches = useLivestockStore((s) => s.batches)
  const movements = useLivestockStore((s) => s.movements)
  const createBatch = useLivestockStore((s) => s.createBatch)
  const recordMovement = useLivestockStore((s) => s.recordMovement)
  const closeBatch = useLivestockStore((s) => s.closeBatch)
  const deleteBatch = useLivestockStore((s) => s.deleteBatch)
  const getBatchStats = useLivestockStore((s) => s.getBatchStats)
  const getAllStats = useLivestockStore((s) => s.getAllStats)
  const healthRecords = useHealthStore((s) => s.records)
  const addNotification = useNotificationStore((s) => s.addNotification)

  const stats = useMemo(() => getAllStats(), [getAllStats])

  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [viewing, setViewing] = useState(null)
  const [movementFor, setMovementFor] = useState(null)
  const [movement, setMovement] = useState(emptyMovement)
  const [closing, setClosing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return batches
    const q = query.toLowerCase()
    return batches.filter(
      (b) =>
        (b.batchRef || '').toLowerCase().includes(q) ||
        (b.breed || '').toLowerCase().includes(q) ||
        b.species.toLowerCase().includes(q) ||
        (b.location || '').toLowerCase().includes(q)
    )
  }, [batches, query])

  const speciesLabel = (v) => speciesOptions.find((s) => s.value === v)?.label || v

  const submitCreate = () => {
    if (!form.batchRef.trim() || !Number(form.initialStock) || Number(form.initialStock) <= 0) {
      toast.error('Batch reference and initial stock are required')
      return
    }
    createBatch({ ...form, initialStock: Number(form.initialStock) })
    addNotification({
      type: 'stocking',
      title: 'New batch created',
      message: `${form.batchRef} — ${speciesLabel(form.species)} × ${form.initialStock}`,
      link: '/livestock',
    })
    toast.success('Batch created')
    setCreating(false)
    setForm(emptyForm)
  }

  const submitMovement = () => {
    if (!movementFor || !Number(movement.quantity) || Number(movement.quantity) <= 0) {
      toast.error('Enter a valid quantity')
      return
    }
    recordMovement(movementFor.id, { ...movement, quantity: Number(movement.quantity) })
    if (movement.type === 'mortality') {
      addNotification({
        type: 'mortality',
        title: 'Mortality recorded',
        message: `${movement.quantity} lost in ${movementFor.batchRef}`,
        link: '/livestock',
      })
    }
    toast.success('Movement recorded')
    setMovementFor(null)
    setMovement(emptyMovement)
  }

  const speciesCount = Object.entries(stats.speciesBreakdown).sort((a, b) => b[1] - a[1])
  const maxSpecies = Math.max(...speciesCount.map(([, n]) => n), 1)

  return (
    <div>
      <PageHeader
        icon={Egg}
        title="Livestock"
        subtitle="Batches of poultry and animals across the farm"
        breadcrumb="Farming"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>
            New Batch
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Active Batches" value={stats.activeBatches} icon={Layers} variant="info" hint="Currently on the farm" />
        <StatCard label="Animals in Stock" value={stats.totalAnimals.toLocaleString()} icon={Egg} variant="success" hint={`${stats.totalInitial.toLocaleString()} initial`} />
        <StatCard label="Total Mortality" value={stats.totalMortality.toLocaleString()} icon={Skull} variant="danger" hint={`${stats.mortalityRate}% mortality rate`} />
        <StatCard label="Species" value={speciesCount.length} icon={PieChart} variant="purple" hint="Types currently farmed" />
      </div>

      {speciesCount.length > 0 && (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-card p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-4 h-4 text-agri-600" />
            <h3 className="font-bold text-stone-800">Species Breakdown</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {speciesCount.map(([species, count]) => (
              <div key={species}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-stone-700 capitalize">{speciesLabel(species)}</span>
                  <span className="font-semibold text-stone-800">{count.toLocaleString()}</span>
                </div>
                <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-agri-600 to-agri-400" style={{ width: `${(count / maxSpecies) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <DataTable
        pagination
        pageSize={8}
        data={filtered}
        toolbar={<SearchInput value={query} onChange={setQuery} placeholder="Search batches..." className="sm:max-w-xs" />}
        emptyMessage="No batches yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setForm(emptyForm); setCreating(true) }}>Create your first batch</Button>}
        columns={[
          {
            key: 'batch',
            label: 'Batch',
            render: (b) => {
              const s = getBatchStats(b.id)
              return (
                <div>
                  <p className="font-semibold text-stone-800">{b.batchRef || b.id}</p>
                  <p className="text-xs text-stone-400 capitalize">
                    {speciesLabel(b.species)}{b.breed ? ` · ${b.breed}` : ''} · {s?.age || '—'}
                  </p>
                </div>
              )
            },
          },
          {
            key: 'current',
            label: 'Current',
            render: (b) => (
              <span className="font-bold text-stone-800">{getBatchStats(b.id)?.current.toLocaleString() || 0}</span>
            ),
          },
          {
            key: 'sold',
            label: 'Sold',
            render: (b) => <span className="text-stone-600">{getBatchStats(b.id)?.sold.toLocaleString() || 0}</span>,
          },
          {
            key: 'mortality',
            label: 'Mortality',
            render: (b) => (
              <span className="text-red-600">{getBatchStats(b.id)?.mortality.toLocaleString() || 0}</span>
            ),
          },
          {
            key: 'health',
            label: 'Health',
            render: (b) => <StatusBadge value={b.healthStatus} options={healthOptions} />,
          },
          {
            key: 'vax',
            label: 'Vaccination',
            render: (b) => <StatusBadge value={b.vaccinationStatus} options={vaccinationOptions} />,
          },
          {
            key: 'status',
            label: 'Status',
            render: (b) => <StatusBadge value={b.status} options={statusOptions} />,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (b) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => setViewing(b)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="View details"
                >
                  <Eye className="w-4 h-4" />
                </button>
                {b.status === 'active' && (
                  <>
                    <button
                      onClick={() => { setMovementFor(b); setMovement(emptyMovement) }}
                      className="px-2 py-1 rounded-lg text-agri-700 bg-agri-50 hover:bg-agri-100 text-xs font-semibold transition-colors"
                      title="Record movement"
                    >
                      Record
                    </button>
                    <button
                      onClick={() => setClosing(b)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                      title="Close batch"
                    >
                      <Archive className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  onClick={() => setDeleting(b)}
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
        title="Create New Batch"
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setCreating(false)}>Cancel</Button>
            <Button onClick={submitCreate}>Create Batch</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Batch Reference" required>
              <Input value={form.batchRef} onChange={(e) => setForm({ ...form, batchRef: e.target.value })} placeholder="e.g. B-2026-001" autoFocus />
            </Field>
            <Field label="Species" required>
              <Input as="select" value={form.species} onChange={(e) => setForm({ ...form, species: e.target.value })}>
                {speciesOptions.map((s) => (
                  <optgroup key={s.group} label={s.group}>
                    <option value={s.value}>{s.label}</option>
                  </optgroup>
                ))}
              </Input>
            </Field>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Breed">
              <Input value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} placeholder="e.g. Ross 308" />
            </Field>
            <Field label="Gender">
              <Input as="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                {genderOptions.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
              </Input>
            </Field>
            <Field label="Initial Stock" required>
              <Input type="number" min="0" value={form.initialStock} onChange={(e) => setForm({ ...form, initialStock: e.target.value })} placeholder="e.g. 300" />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Date Acquired">
              <Input type="date" value={form.dateAcquired} onChange={(e) => setForm({ ...form, dateAcquired: e.target.value })} />
            </Field>
            <Field label="Date Hatched (if hatched on farm)">
              <Input type="date" value={form.dateHatched} onChange={(e) => setForm({ ...form, dateHatched: e.target.value })} />
            </Field>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Health">
              <Input as="select" value={form.healthStatus} onChange={(e) => setForm({ ...form, healthStatus: e.target.value })}>
                {healthOptions.map((h) => <option key={h.value} value={h.value}>{h.label}</option>)}
              </Input>
            </Field>
            <Field label="Feeding">
              <Input as="select" value={form.feedingStatus} onChange={(e) => setForm({ ...form, feedingStatus: e.target.value })}>
                {feedingOptions.map((f) => <option key={f.value} value={f.value}>{f.label}</option>)}
              </Input>
            </Field>
            <Field label="Vaccination">
              <Input as="select" value={form.vaccinationStatus} onChange={(e) => setForm({ ...form, vaccinationStatus: e.target.value })}>
                {vaccinationOptions.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
              </Input>
            </Field>
          </div>
          <Field label="Location">
            <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g. Pen A" />
          </Field>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Feed program, supplier, target weight..." />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!movementFor}
        onClose={() => setMovementFor(null)}
        title={movementFor ? `Record Movement — ${movementFor.batchRef}` : ''}
        footer={
          <>
            <Button variant="secondary" onClick={() => setMovementFor(null)}>Cancel</Button>
            <Button
              variant={movement.type === 'mortality' ? 'danger' : 'primary'}
              onClick={submitMovement}
            >
              Save Movement
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Type">
            <Input as="select" value={movement.type} onChange={(e) => setMovement({ ...movement, type: e.target.value })}>
              {movementTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </Input>
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Quantity" required>
              <Input type="number" min="0" value={movement.quantity} onChange={(e) => setMovement({ ...movement, quantity: e.target.value })} placeholder="e.g. 20" autoFocus />
            </Field>
            <Field label="Date">
              <Input type="date" value={movement.date} onChange={(e) => setMovement({ ...movement, date: e.target.value })} />
            </Field>
          </div>
          <Field label="Reason">
            <Input value={movement.reason} onChange={(e) => setMovement({ ...movement, reason: e.target.value })} placeholder="e.g. Sold to customer / found dead / added stock" />
          </Field>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={movement.notes} onChange={(e) => setMovement({ ...movement, notes: e.target.value })} placeholder="Optional details" />
          </Field>
        </div>
      </Modal>

      <Modal
        open={!!viewing}
        onClose={() => setViewing(null)}
        title={viewing ? `${viewing.batchRef || viewing.id} — ${speciesLabel(viewing.species)}` : ''}
        size="lg"
      >
        {viewing && (() => {
          const s = getBatchStats(viewing.id) || {}
          const batchMovements = movements.filter((m) => m.batchId === viewing.id)
          const batchHealth = healthRecords.filter((r) => r.batchId === viewing.id)
          return (
            <div className="space-y-5">
              <div className="flex flex-wrap gap-2">
                <StatusBadge value={viewing.status} options={statusOptions} />
                <Badge color="text-stone-600" bg="bg-stone-100">Age: {s.age || '—'}</Badge>
                <StatusBadge value={viewing.healthStatus} options={healthOptions} />
                <StatusBadge value={viewing.vaccinationStatus} options={vaccinationOptions} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Initial', value: s.initial?.toLocaleString() },
                  { label: 'Current', value: s.current?.toLocaleString() },
                  { label: 'Sold', value: s.sold?.toLocaleString() },
                  { label: 'Mortality', value: s.mortality?.toLocaleString() },
                ].map((k) => (
                  <div key={k.label} className="bg-stone-50 rounded-xl p-3 text-center">
                    <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wider">{k.label}</p>
                    <p className="text-lg font-bold text-stone-800 mt-0.5">{k.value || 0}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Recent Movements</h4>
                {batchMovements.length === 0 ? (
                  <EmptyState message="No movements recorded" />
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin pr-1">
                    {batchMovements.slice(0, 10).map((m) => (
                      <div key={m.id} className="flex items-center justify-between text-sm bg-stone-50 rounded-xl px-3 py-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            m.type === 'sold' ? 'bg-blue-500' : m.type === 'mortality' ? 'bg-red-500' : m.type === 'stock_added' ? 'bg-emerald-500' : 'bg-orange-500'
                          }`} />
                          <span className="text-stone-700 truncate">
                            <span className="font-semibold capitalize">{m.type.replace('_', ' ')}</span>
                            {m.reason ? ` — ${m.reason}` : ''}
                          </span>
                        </div>
                        <span className="font-semibold text-stone-800 shrink-0">{m.quantity}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {batchHealth.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">Health Records</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin pr-1">
                    {batchHealth.slice(0, 10).map((r) => (
                      <div key={r.id} className="text-sm bg-stone-50 rounded-xl px-3 py-2">
                        <p className="font-semibold text-stone-700 capitalize">{r.type}{r.disease ? ` — ${r.disease}` : ''}</p>
                        {r.treatment && <p className="text-xs text-stone-500 mt-0.5">{r.treatment}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {viewing.notes && (
                <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-sm text-amber-800">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1">Notes</p>
                  {viewing.notes}
                </div>
              )}
            </div>
          )
        })()}
      </Modal>

      <ConfirmDialog
        open={!!closing}
        title="Close this batch?"
        message={`${closing?.batchRef} will be archived and stop contributing to farm totals.`}
        confirmLabel="Close batch"
        variant="warning"
        onConfirm={() => {
          closeBatch(closing.id)
          toast.success('Batch closed')
        }}
        onClose={() => setClosing(null)}
      />

      <ConfirmDialog
        open={!!deleting}
        title="Delete batch?"
        message={`${deleting?.batchRef} and all its movements will be permanently removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteBatch(deleting.id)
          toast.success('Batch deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
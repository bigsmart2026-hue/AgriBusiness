import { useMemo, useState } from 'react'
import { Dog, Plus, PawPrint, CalendarCheck, CircleCheck, HeartPulse, Pencil, Trash2 } from 'lucide-react'
import { useDogStore } from '../store/dogStore'
import { useNotificationStore } from '../store/notificationStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  StatusBadge, SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { friendlyAge } from '../lib/format'

const dogStatusOptions = [
  { value: 'Available', label: 'Available', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'Reserved', label: 'Reserved', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'Sold', label: 'Sold', color: 'text-blue-700', bg: 'bg-blue-100' },
]

const healthOptions = [
  { value: 'Healthy', label: 'Healthy', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'Under Treatment', label: 'Under Treatment', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'Recovering', label: 'Recovering', color: 'text-sky-700', bg: 'bg-sky-100' },
]

const vaxOptions = [
  { value: 'Up to Date', label: 'Up to Date', color: 'text-emerald-700', bg: 'bg-emerald-100' },
  { value: 'Due', label: 'Due', color: 'text-amber-700', bg: 'bg-amber-100' },
  { value: 'Overdue', label: 'Overdue', color: 'text-red-700', bg: 'bg-red-100' },
  { value: 'Not Started', label: 'Not Started', color: 'text-stone-600', bg: 'bg-stone-100' },
]

const emptyForm = {
  name: '', breed: '', gender: 'Male', dateOfBirth: '', age: '',
  healthStatus: 'Healthy', vaccinationStatus: 'Up to Date', price: '', notes: '',
}

export default function Dogs() {
  const dogs = useDogStore((s) => s.dogs)
  const addDog = useDogStore((s) => s.addDog)
  const updateStatus = useDogStore((s) => s.updateStatus)
  const updateDog = useDogStore((s) => s.updateDog)
  const deleteDog = useDogStore((s) => s.deleteDog)
  const getStats = useDogStore((s) => s.getStats)
  const stats = getStats()
  const addNotification = useNotificationStore((s) => s.addNotification)

  const [query, setQuery] = useState('')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return dogs
    const q = query.toLowerCase()
    return dogs.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.breed.toLowerCase().includes(q) ||
        d.dogId.toLowerCase().includes(q)
    )
  }, [dogs, query])

  const submit = () => {
    if (!form.name.trim() || !form.breed.trim()) {
      toast.error('Name and breed are required')
      return
    }
    if (editing) {
      updateDog(editing.dogId, form)
      toast.success(`${form.name} updated`)
    } else {
      addDog(form)
      addNotification({
        type: 'system',
        title: 'New dog listed',
        message: `${form.name} (${form.breed}) added to the kennel`,
        link: '/admin/dogs',
      })
      toast.success(`${form.name} added`)
    }
    setCreating(false)
    setEditing(null)
    setForm(emptyForm)
  }

  const startEdit = (dog) => {
    setEditing(dog)
    setForm({
      name: dog.name, breed: dog.breed, gender: dog.gender, dateOfBirth: dog.dateOfBirth || '',
      age: dog.age || '', healthStatus: dog.healthStatus, vaccinationStatus: dog.vaccinationStatus,
      price: dog.price || '', notes: dog.notes || '',
    })
    setCreating(true)
  }

  return (
    <div>
      <PageHeader
        icon={Dog}
        title="Dogs & Kennel"
        subtitle="Manage the farm's dogs — health, vaccinations and sales"
        breadcrumb="Farming"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setEditing(null); setForm(emptyForm); setCreating(true) }}>
            Add Dog
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Dogs" value={stats.total} icon={PawPrint} variant="info" hint="In the kennel" />
        <StatCard label="Available" value={stats.available} icon={HeartPulse} variant="success" hint="Ready for new homes" />
        <StatCard label="Reserved" value={stats.reserved} icon={CalendarCheck} variant="warning" hint="Held for buyers" />
        <StatCard label="Sold" value={stats.sold} icon={CircleCheck} variant="purple" hint="Happy homes found" />
      </div>

      <DataTable
        pagination
        pageSize={8}
        data={filtered}
        toolbar={
          <SearchInput value={query} onChange={setQuery} placeholder="Search by name, breed, ID..." className="sm:max-w-xs" />
        }
        emptyMessage="No dogs in the kennel yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setEditing(null); setForm(emptyForm); setCreating(true) }}>Add your first dog</Button>}
        columns={[
          {
            key: 'dog',
            label: 'Dog',
            render: (d) => (
              <div>
                <p className="font-semibold text-stone-800">{d.name}</p>
                <p className="text-xs text-stone-400">{d.dogId} · {d.breed}</p>
              </div>
            ),
          },
          {
            key: 'gender',
            label: 'Gender',
            render: (d) => (
              <span className="text-stone-600">{d.gender}</span>
            ),
          },
          {
            key: 'age',
            label: 'Age',
            render: (d) => (
              <span className="text-stone-600">{friendlyAge(d.dateOfBirth, d.age)}</span>
            ),
          },
          {
            key: 'health',
            label: 'Health',
            render: (d) => <StatusBadge value={d.healthStatus} options={healthOptions} />,
          },
          {
            key: 'vax',
            label: 'Vaccination',
            render: (d) => <StatusBadge value={d.vaccinationStatus} options={vaxOptions} />,
          },
          {
            key: 'price',
            label: 'Price',
            render: (d) => (
              <span className="font-semibold text-stone-800 whitespace-nowrap">₦{Number(d.price || 0).toLocaleString()}</span>
            ),
          },
          {
            key: 'status',
            label: 'Status',
            render: (d) => <StatusBadge value={d.status} options={dogStatusOptions} />,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (d) => (
              <div className="flex items-center justify-end gap-1.5">
                {d.status === 'Available' ? (
                  <button
                    onClick={() => { updateStatus(d.dogId, 'Reserved'); toast.success(`${d.name} reserved`) }}
                    className="px-2 py-1 rounded-lg text-amber-700 bg-amber-50 hover:bg-amber-100 text-xs font-semibold transition-colors"
                    title="Reserve"
                  >
                    Reserve
                  </button>
                ) : d.status === 'Reserved' ? (
                  <button
                    onClick={() => { updateStatus(d.dogId, 'Sold'); addNotification({ type: 'new-order', title: 'Dog sold', message: `${d.name} (${d.dogId}) sold` }); toast.success(`${d.name} marked as sold`) }}
                    className="px-2 py-1 rounded-lg text-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold transition-colors"
                    title="Mark as sold"
                  >
                    Mark Sold
                  </button>
                ) : null}
                <button
                  onClick={() => startEdit(d)}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleting(d)}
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
        onClose={() => { setCreating(false); setEditing(null) }}
        title={editing ? `Edit ${editing.name}` : 'Add New Dog'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setCreating(false); setEditing(null) }}>Cancel</Button>
            <Button onClick={submit}>{editing ? 'Save Changes' : 'Add Dog'}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Name" required>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rex" autoFocus />
            </Field>
            <Field label="Breed" required>
              <Input value={form.breed} onChange={(e) => setForm({ ...form, breed: e.target.value })} placeholder="e.g. German Shepherd" />
            </Field>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Gender">
              <Input as="select" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </Input>
            </Field>
            <Field label="Date of Birth" hint="Used to auto-calculate age">
              <Input type="date" value={form.dateOfBirth} onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })} />
            </Field>
            <Field label="Price (₦)">
              <Input type="number" min="0" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="e.g. 150000" />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Health Status">
              <Input as="select" value={form.healthStatus} onChange={(e) => setForm({ ...form, healthStatus: e.target.value })}>
                {healthOptions.map((h) => <option key={h.value} value={h.value}>{h.label}</option>)}
              </Input>
            </Field>
            <Field label="Vaccination Status">
              <Input as="select" value={form.vaccinationStatus} onChange={(e) => setForm({ ...form, vaccinationStatus: e.target.value })}>
                {vaxOptions.map((v) => <option key={v.value} value={v.value}>{v.label}</option>)}
              </Input>
            </Field>
          </div>
          <Field label="Notes">
            <Input as="textarea" rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Temperament, parentage, papers..." />
          </Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Remove dog?"
        message={`${deleting?.name} (${deleting?.dogId}) will be removed from the kennel records.`}
        confirmLabel="Remove"
        onConfirm={() => {
          deleteDog(deleting.dogId)
          toast.success('Dog removed')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
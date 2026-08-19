import { useMemo, useState } from 'react'
import { ClipboardList, Plus, Trash2, CalendarDays, Wallet, Pencil } from 'lucide-react'
import { useFarmOpsStore, categories, activitySuggestions, locations } from '../store/farmOpsStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira } from '../lib/format'

const emptyForm = {
  activity: '', category: 'feeding', location: '', staffMember: '',
  description: '', cost: '', date: new Date().toISOString().split('T')[0],
}

export default function FarmOperations() {
  const logs = useFarmOpsStore((s) => s.logs)
  const addLog = useFarmOpsStore((s) => s.addLog)
  const updateLog = useFarmOpsStore((s) => s.updateLog)
  const deleteLog = useFarmOpsStore((s) => s.deleteLog)
  const getStats = useFarmOpsStore((s) => s.getStats)
  const stats = getStats()

  const [query, setQuery] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    let list = logs
    if (catFilter !== 'all') list = list.filter((l) => l.category === catFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (l) =>
          l.activity.toLowerCase().includes(q) ||
          (l.description || '').toLowerCase().includes(q) ||
          (l.staffMember || '').toLowerCase().includes(q) ||
          (l.location || '').toLowerCase().includes(q)
      )
    }
    return list
  }, [logs, query, catFilter])

  const catInfo = (v) => categories.find((c) => c.value === v) || categories[categories.length - 1]
  const suggestions = activitySuggestions[form.category] || []

  const submit = () => {
    if (!form.activity.trim() || !form.category) {
      toast.error('Activity and category are required')
      return
    }
    if (editing) {
      updateLog(editing.id, form)
      toast.success('Log updated')
    } else {
      addLog(form)
      toast.success('Activity logged')
    }
    setCreating(false)
    setEditing(null)
    setForm(emptyForm)
  }

  return (
    <div>
      <PageHeader
        icon={ClipboardList}
        title="Farm Activities"
        subtitle="Daily operations log — feeding, cleaning, vaccination and more"
        breadcrumb="Farming"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setEditing(null); setForm(emptyForm); setCreating(true) }}>
            Log Activity
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Activities Logged" value={stats.totalLogs} icon={ClipboardList} variant="info" hint="All time" />
        <StatCard label="This Month" value={stats.thisMonth} icon={CalendarDays} variant="success" hint={`${stats.thisWeek} this week`} />
        <StatCard label="Cost Incurred" value={naira(stats.totalCost)} icon={Wallet} variant="warning" hint={`${naira(stats.monthCost)} this month`} />
        <StatCard label="Categories" value={categories.length} icon={ClipboardList} variant="purple" hint="Types of farm work" />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <SearchInput value={query} onChange={setQuery} placeholder="Search activities..." className="sm:max-w-xs" />
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="h-9 px-3 text-sm rounded-xl border border-stone-200 bg-white text-stone-600 outline-none focus:border-agri-500"
            >
              <option value="all">All categories</option>
              {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
        }
        emptyMessage="No activities logged yet"
        emptyAction={<Button size="sm" icon={Plus} onClick={() => { setEditing(null); setForm(emptyForm); setCreating(true) }}>Log your first activity</Button>}
        columns={[
          {
            key: 'activity',
            label: 'Activity',
            render: (l) => {
              const c = catInfo(l.category)
              return (
                <div className="flex items-center gap-3 min-w-0">
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
                    <c.icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-stone-800 truncate">{l.activity}</p>
                    <p className="text-xs text-stone-400 truncate">{c.label} · {l.id}</p>
                  </div>
                </div>
              )
            },
          },
          {
            key: 'location',
            label: 'Location',
            render: (l) => <span className="text-stone-600">{l.location || '—'}</span>,
          },
          {
            key: 'staff',
            label: 'Staff',
            render: (l) => <span className="text-stone-600">{l.staffMember || '—'}</span>,
          },
          {
            key: 'cost',
            label: 'Cost',
            render: (l) => (
              <span className={Number(l.cost) > 0 ? 'font-semibold text-stone-800 whitespace-nowrap' : 'text-stone-300'}>
                {Number(l.cost) > 0 ? naira(l.cost) : '—'}
              </span>
            ),
          },
          {
            key: 'date',
            label: 'Date',
            render: (l) => <span className="text-stone-500 text-xs whitespace-nowrap">{l.date}</span>,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (l) => (
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => {
                    setEditing(l)
                    setForm({ activity: l.activity, category: l.category, location: l.location || '', staffMember: l.staffMember || '', description: l.description || '', cost: l.cost || '', date: l.date })
                    setCreating(true)
                  }}
                  className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleting(l)}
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
        title={editing ? 'Edit Activity' : 'Log Farm Activity'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => { setCreating(false); setEditing(null) }}>Cancel</Button>
            <Button onClick={submit}>{editing ? 'Save Changes' : 'Log Activity'}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Category">
            <Input as="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </Input>
          </Field>
          <Field label="Activity" required hint={suggestions.length > 0 ? `Suggestions: ${suggestions.join(', ')}` : undefined}>
            <Input value={form.activity} onChange={(e) => setForm({ ...form, activity: e.target.value })} placeholder="e.g. Morning feed" autoFocus />
          </Field>
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Location">
              <Input as="select" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                <option value="">Select location</option>
                {locations.map((l) => <option key={l} value={l}>{l}</option>)}
              </Input>
            </Field>
            <Field label="Staff Member">
              <Input value={form.staffMember} onChange={(e) => setForm({ ...form, staffMember: e.target.value })} placeholder="Who did it" />
            </Field>
            <Field label="Cost (₦)">
              <Input type="number" min="0" value={form.cost} onChange={(e) => setForm({ ...form, cost: e.target.value })} placeholder="0 if none" />
            </Field>
          </div>
          <Field label="Description">
            <Input as="textarea" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What was done and any observations" />
          </Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete log?"
        message={`"${deleting?.activity}" will be permanently removed from the farm log.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteLog(deleting.id)
          toast.success('Log deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
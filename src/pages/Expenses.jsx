import { useMemo, useState } from 'react'
import { Wallet, Plus, PiggyBank, PieChart, TrendingDown, Trash2, Pencil } from 'lucide-react'
import { useExpenseStore, expenseCategories, paymentMethods } from '../store/expenseStore'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  SearchInput, ConfirmDialog,
} from '../components/ui'
import { toast } from '../lib/toast'
import { naira } from '../lib/format'

const emptyForm = { category: 'animal-feed', amount: '', description: '', date: new Date().toISOString().split('T')[0], paymentMethod: 'cash' }

export default function Expenses() {
  const expenses = useExpenseStore((s) => s.expenses)
  const addExpense = useExpenseStore((s) => s.addExpense)
  const updateExpense = useExpenseStore((s) => s.updateExpense)
  const deleteExpense = useExpenseStore((s) => s.deleteExpense)
  const getStats = useExpenseStore((s) => s.getStats)
  const stats = getStats()

  const [query, setQuery] = useState('')
  const [catFilter, setCatFilter] = useState('all')
  const [creating, setCreating] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const filtered = useMemo(() => {
    let list = expenses
    if (catFilter !== 'all') list = list.filter((e) => e.category === catFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (e) =>
          e.description.toLowerCase().includes(q) ||
          e.id.toLowerCase().includes(q) ||
          e.paymentMethod.toLowerCase().includes(q)
      )
    }
    return list
  }, [expenses, query, catFilter])

  const catIcon = (value) => expenseCategories.find((c) => c.value === value) || expenseCategories[expenseCategories.length - 1]
  const catLabel = (value) => expenseCategories.find((c) => c.value === value)?.label || value

  const totalMonth = useMemo(
    () => expenses.filter((e) => {
      const d = new Date(e.date)
      return d.getMonth() === new Date().getMonth() && d.getFullYear() === new Date().getFullYear()
    }).reduce((s, e) => s + e.amount, 0),
    [expenses]
  )

  const submit = () => {
    if (!Number(form.amount) || Number(form.amount) <= 0) {
      toast.error('Enter a valid amount')
      return
    }
    if (editing) {
      updateExpense(editing.id, form)
      toast.success('Expense updated')
    } else {
      addExpense(form)
      toast.success('Expense recorded')
    }
    setCreating(false)
    setEditing(null)
    setForm(emptyForm)
  }

  return (
    <div>
      <PageHeader
        icon={Wallet}
        title="Expenses"
        subtitle="Track every naira spent on the farm"
        breadcrumb="Finance"
        actions={
          <Button size="sm" icon={Plus} onClick={() => { setEditing(null); setForm({ ...emptyForm, date: new Date().toISOString().split('T')[0] }); setCreating(true) }}>
            Add Expense
          </Button>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Expenses" value={naira(stats.totalExpenses)} icon={PiggyBank} variant="warning" hint={`${stats.expenseCount} records`} />
        <StatCard label="This Month" value={naira(totalMonth)} icon={TrendingDown} variant="warning" hint="Running total" />
        <StatCard label="Revenue" value={naira(stats.revenue)} icon={Wallet} variant="success" hint="All-time income" />
        <StatCard label="Net Profit" value={naira(stats.netProfit)} icon={PiggyBank} variant={stats.netProfit >= 0 ? 'success' : 'danger'} hint={`${stats.profitMargin}% margin`} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <DataTable
            pagination
            pageSize={10}
            data={filtered}
            toolbar={
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <SearchInput value={query} onChange={setQuery} placeholder="Search expenses..." className="sm:max-w-xs" />
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="h-9 px-3 text-sm rounded-xl border border-stone-200 bg-white text-stone-600 outline-none focus:border-agri-500"
                >
                  <option value="all">All categories</option>
                  {expenseCategories.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            }
            emptyMessage="No expenses recorded yet"
            emptyAction={<Button size="sm" icon={Plus} onClick={() => { setEditing(null); setCreating(true) }}>Record your first expense</Button>}
            columns={[
              {
                key: 'expense',
                label: 'Expense',
                render: (e) => {
                  const c = catIcon(e.category)
                  return (
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${c.bg} ${c.color}`}>
                        <c.icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-semibold text-stone-800 truncate">{e.description || c.label}</p>
                        <p className="text-xs text-stone-400">{c.label} · {e.id}</p>
                      </div>
                    </div>
                  )
                },
              },
              {
                key: 'date',
                label: 'Date',
                render: (e) => <span className="text-stone-500 text-xs whitespace-nowrap">{e.date}</span>,
              },
              {
                key: 'method',
                label: 'Method',
                render: (e) => (
                  <span className="text-xs font-medium text-stone-500 uppercase">{e.paymentMethod}</span>
                ),
              },
              {
                key: 'amount',
                label: 'Amount',
                render: (e) => <span className="font-bold text-red-600 whitespace-nowrap">-{naira(e.amount)}</span>,
              },
              {
                key: 'actions',
                label: 'Actions',
                cellClass: 'text-right whitespace-nowrap',
                render: (e) => (
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => {
                        setEditing(e)
                        setForm({ category: e.category, amount: e.amount, description: e.description, date: e.date, paymentMethod: e.paymentMethod })
                        setCreating(true)
                      }}
                      className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 transition-colors"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleting(e)}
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
        </div>

        <div className="bg-white rounded-2xl border border-stone-100 shadow-card p-5 h-fit">
          <div className="flex items-center gap-2 mb-4">
            <PieChart className="w-4 h-4 text-agri-600" />
            <h3 className="font-bold text-stone-800">Spending by Category</h3>
          </div>
          {stats.topCategories.length === 0 ? (
            <p className="text-sm text-stone-400 text-center py-8">No spending data yet</p>
          ) : (
            <div className="space-y-4">
              {stats.topCategories.slice(0, 6).map(([cat, total]) => {
                const c = catIcon(cat)
                const pct = stats.totalExpenses > 0 ? Math.round((total / stats.totalExpenses) * 100) : 0
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-stone-700">{catLabel(cat)}</span>
                      <span className="text-stone-500">{naira(total)} · {pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-stone-100 overflow-hidden">
                      <div className={`h-full rounded-full ${c.bg.replace('100', '400')} transition-all duration-700`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>

      <Modal
        open={creating}
        onClose={() => { setCreating(false); setEditing(null) }}
        title={editing ? 'Edit Expense' : 'Add Expense'}
        footer={
          <>
            <Button variant="secondary" onClick={() => { setCreating(false); setEditing(null) }}>Cancel</Button>
            <Button onClick={submit}>{editing ? 'Save Changes' : 'Add Expense'}</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Field label="Category">
            <Input as="select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {expenseCategories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </Input>
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Amount (₦)" required>
              <Input type="number" min="0" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 25000" autoFocus />
            </Field>
            <Field label="Date">
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </Field>
          </div>
          <Field label="Description">
            <Input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="e.g. 4 bags of broiler starter feed" />
          </Field>
          <Field label="Payment Method">
            <Input as="select" value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
              {paymentMethods.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </Input>
          </Field>
        </div>
      </Modal>

      <ConfirmDialog
        open={!!deleting}
        title="Delete expense?"
        message={`${deleting?.description || 'This expense'} of ${deleting ? naira(deleting.amount) : ''} will be removed.`}
        confirmLabel="Delete"
        onConfirm={() => {
          deleteExpense(deleting.id)
          toast.success('Expense deleted')
        }}
        onClose={() => setDeleting(null)}
      />
    </div>
  )
}
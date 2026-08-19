import { useEffect, useMemo, useState } from 'react'
import { Users as UsersIcon, ShieldCheck, UserCog, ShieldAlert, UserPlus } from 'lucide-react'
import { useAuthStore, DEMO_USERS } from '../store/authStore'
import { ROLES, roleOptions } from '../lib/roles'
import {
  PageHeader, StatCard, DataTable, Button, Modal, Field, Input,
  Badge, SearchInput, Spinner,
} from '../components/ui'
import { toast } from '../lib/toast'
import { dateOnly } from '../lib/format'

export default function Users() {
  const user = useAuthStore((s) => s.user)
  const getAllUsers = useAuthStore((s) => s.getAllUsers)
  const updateRole = useAuthStore((s) => s.updateRole)

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState(null)
  const [newRole, setNewRole] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let mounted = true
    getAllUsers().then((list) => {
      if (!mounted) return
      const demo = DEMO_USERS.map((d, i) => ({
        uid: 'demo-' + i,
        email: d.email,
        name: d.name,
        role: d.role,
        createdAt: new Date().toISOString(),
        _demo: true,
      }))
      const seen = new Set(list.map((u) => u.email))
      setUsers([...list, ...demo.filter((d) => !seen.has(d.email))])
      setLoading(false)
    })
    return () => { mounted = false }
  }, [getAllUsers])

  const filtered = useMemo(() => {
    if (!query.trim()) return users
    const q = query.toLowerCase()
    return users.filter(
      (u) =>
        (u.name || '').toLowerCase().includes(q) ||
        (u.email || '').toLowerCase().includes(q) ||
        (u.role || '').toLowerCase().includes(q)
    )
  }, [users, query])

  const roleBadge = (role) => {
    const opt = roleOptions.find((r) => r.value === role)
    return opt ? <Badge color={opt.color} bg={opt.bg}>{opt.label}</Badge> : <Badge>{role || 'customer'}</Badge>
  }

  const roleCount = (role) => users.filter((u) => u.role === role).length

  const saveRole = async () => {
    if (!editing || !newRole) return
    setSaving(true)
    if (editing._demo) {
      setUsers((prev) => prev.map((u) => (u.uid === editing.uid ? { ...u, role: newRole } : u)))
      setSaving(false)
      setEditing(null)
      toast.success(`${editing.name}'s role updated (demo)`)
      return
    }
    const ok = await updateRole(editing.uid, newRole)
    setSaving(false)
    if (ok) {
      setUsers((prev) => prev.map((u) => (u.uid === editing.uid ? { ...u, role: newRole } : u)))
      setEditing(null)
      toast.success(`${editing.name}'s role updated`)
    } else {
      toast.error('Could not update role')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-32">
        <Spinner size="lg" label="Loading users..." />
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        icon={UsersIcon}
        title="Staff & Roles"
        subtitle="Manage who can access the farm management system"
        breadcrumb="System"
        actions={
          <span className="inline-flex items-center gap-1.5 text-xs text-stone-400">
            <ShieldCheck className="w-4 h-4" /> Super admin only
          </span>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total Users" value={users.length} icon={UsersIcon} variant="info" hint="Including demo accounts" />
        <StatCard label="Super Admins" value={roleCount(ROLES.SUPER_ADMIN)} icon={ShieldAlert} variant="danger" hint="Full system access" />
        <StatCard label="Farm Managers" value={roleCount(ROLES.FARM_MANAGER)} icon={UserCog} variant="success" hint="Farm operations" />
        <StatCard label="Staff Accounts" value={users.filter((u) => u.role !== ROLES.CUSTOMER).length} icon={UserPlus} variant="purple" hint="Non-customer roles" />
      </div>

      <DataTable
        pagination
        pageSize={10}
        data={filtered}
        toolbar={<SearchInput value={query} onChange={setQuery} placeholder="Search by name, email or role..." className="sm:max-w-xs" />}
        emptyMessage="No users found"
        columns={[
          {
            key: 'user',
            label: 'User',
            render: (u) => (
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-xl bg-agri-100 text-agri-700 flex items-center justify-center font-bold shrink-0">
                  {(u.name || u.email || '?').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-stone-800 truncate">
                    {u.name}
                    {u._demo && <span className="ml-1.5 text-[10px] font-medium text-stone-400 uppercase">demo</span>}
                  </p>
                  <p className="text-xs text-stone-400 truncate">{u.email}</p>
                </div>
              </div>
            ),
          },
          {
            key: 'role',
            label: 'Role',
            render: (u) => roleBadge(u.role),
          },
          {
            key: 'joined',
            label: 'Joined',
            render: (u) => (
              <span className="text-stone-500 text-xs">{u.createdAt ? dateOnly(u.createdAt) : '—'}</span>
            ),
          },
          {
            key: 'you',
            label: '',
            render: (u) =>
              user?.uid === u.uid ? (
                <span className="text-xs font-semibold text-agri-600">You</span>
              ) : null,
          },
          {
            key: 'actions',
            label: 'Actions',
            cellClass: 'text-right whitespace-nowrap',
            render: (u) =>
              user?.uid === u.uid ? (
                <span className="text-xs text-stone-300">—</span>
              ) : (
                <button
                  onClick={() => { setEditing(u); setNewRole(u.role) }}
                  className="px-2.5 py-1.5 rounded-lg text-agri-700 bg-agri-50 hover:bg-agri-100 text-xs font-semibold transition-colors"
                >
                  Change Role
                </button>
              ),
          },
        ]}
      />

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing ? `Change role — ${editing.name}` : ''}
        footer={
          <>
            <Button variant="secondary" onClick={() => setEditing(null)}>Cancel</Button>
            <Button onClick={saveRole} disabled={saving} icon={ShieldCheck}>
              {saving ? 'Saving...' : 'Save Role'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-agri-100 text-agri-700 flex items-center justify-center font-bold shrink-0">
              {(editing?.name || '?').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-stone-800 truncate">{editing?.name}</p>
              <p className="text-xs text-stone-400 truncate">{editing?.email}</p>
            </div>
          </div>
          <Field label="New Role" hint="Roles control which pages and actions this person can access">
            <Input as="select" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
              {roleOptions.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </Input>
          </Field>
          <div className="rounded-xl bg-stone-50 border border-stone-100 p-3 text-xs text-stone-500 space-y-1">
            <p><span className="font-semibold text-stone-600">Super Admin</span> — everything, including staff management</p>
            <p><span className="font-semibold text-stone-600">Farm Manager</span> — livestock, fish, dogs, eggs, farm activities</p>
            <p><span className="font-semibold text-stone-600">Inventory Manager</span> — products and inventory</p>
            <p><span className="font-semibold text-stone-600">Sales Staff</span> — orders, customers, sales</p>
            <p><span className="font-semibold text-stone-600">Accountant</span> — expenses and reports</p>
            <p><span className="font-semibold text-stone-600">Delivery Staff</span> — deliveries</p>
            <p><span className="font-semibold text-stone-600">Customer</span> — storefront only</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}
import { useMemo, useState } from 'react'
import { Bell, CheckCheck, Trash2, Trash } from 'lucide-react'
import { useNotificationStore, notificationTypes } from '../store/notificationStore'
import { PageHeader, StatCard, Button, SearchInput, ConfirmDialog, EmptyState } from '../components/ui'
import { toast } from '../lib/toast'
import { timeAgo } from '../lib/format'
import { Link } from 'react-router-dom'

export default function Notifications() {
  const notifications = useNotificationStore((s) => s.notifications)
  const markAsRead = useNotificationStore((s) => s.markAsRead)
  const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)
  const deleteNotification = useNotificationStore((s) => s.deleteNotification)
  const clearAll = useNotificationStore((s) => s.clearAll)
  const getStats = useNotificationStore((s) => s.getStats)
  const stats = getStats()

  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [confirmingClear, setConfirmingClear] = useState(false)

  const filtered = useMemo(() => {
    let list = notifications
    if (typeFilter !== 'all') list = list.filter((n) => n.type === typeFilter)
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (n) => n.title.toLowerCase().includes(q) || (n.message || '').toLowerCase().includes(q)
      )
    }
    return list
  }, [notifications, query, typeFilter])

  const typeInfo = (v) => notificationTypes.find((t) => t.value === v) || notificationTypes[notificationTypes.length - 1]

  return (
    <div>
      <PageHeader
        icon={Bell}
        title="Notifications"
        subtitle="Farm alerts — orders, stock, deliveries and animal health"
        breadcrumb="System"
        actions={
          <>
            {notifications.length > 0 && (
              <>
                <Button variant="secondary" size="sm" icon={CheckCheck} onClick={() => { markAllAsRead(); toast.success('All marked as read') }}>
                  Mark All Read
                </Button>
                <Button variant="danger" size="sm" icon={Trash} onClick={() => setConfirmingClear(true)}>
                  Clear All
                </Button>
              </>
            )}
          </>
        }
      />

      <div className="dash-grid mb-6">
        <StatCard label="Total" value={stats.total} icon={Bell} variant="info" hint="All notifications" />
        <StatCard label="Unread" value={stats.unread} icon={Bell} variant="warning" hint="Needs attention" />
        <StatCard label="Orders" value={stats.typeBreakdown['new-order'] || 0} icon={Bell} variant="success" hint="New order alerts" />
        <StatCard label="Mortality" value={stats.typeBreakdown['mortality'] || 0} icon={Bell} variant="danger" hint="Loss alerts" />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-5">
        <SearchInput value={query} onChange={setQuery} placeholder="Search notifications..." className="sm:max-w-xs" />
        <div className="flex items-center gap-1.5 text-xs flex-wrap">
          {['all', ...notificationTypes.map((t) => t.value)].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-full font-medium capitalize transition-colors ${
                typeFilter === t ? 'bg-agri-600 text-white' : 'bg-stone-100 text-stone-500 hover:bg-stone-200'
              }`}
            >
              {t.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-100 shadow-card">
          <EmptyState message={notifications.length === 0 ? 'No notifications yet' : 'No notifications match your filters'} />
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((n) => {
            const t = typeInfo(n.type)
            return (
              <div
                key={n.id}
                className={`bg-white rounded-2xl border shadow-card p-4 flex items-start gap-3 transition-colors ${
                  n.read ? 'border-stone-100' : 'border-agri-200 bg-agri-50/30'
                }`}
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${t.bg} ${t.color}`}>
                  <t.icon className="w-5 h-5" />
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-stone-800 text-sm truncate">{n.title}</p>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-agri-500 shrink-0" title="Unread" />}
                  </div>
                  {n.message && <p className="text-sm text-stone-500 mt-0.5">{n.message}</p>}
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="text-xs text-stone-400">{timeAgo(n.createdAt)}</span>
                    {n.link && (
                      <Link to={n.link} className="text-xs font-semibold text-agri-600 hover:underline">
                        View
                      </Link>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {!n.read && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-agri-600 hover:bg-agri-50 transition-colors"
                      title="Mark as read"
                    >
                      <CheckCheck className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(n.id)}
                    className="p-1.5 rounded-lg text-stone-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <ConfirmDialog
        open={confirmingClear}
        title="Clear all notifications?"
        message="All notifications will be permanently deleted. This cannot be undone."
        confirmLabel="Clear all"
        onConfirm={() => {
          clearAll()
          toast.success('Notifications cleared')
        }}
        onClose={() => setConfirmingClear(false)}
      />
    </div>
  )
}
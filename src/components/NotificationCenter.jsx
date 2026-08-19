import { useState, useRef, useEffect } from 'react'
import { Bell, CheckCheck, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useNotificationStore, notificationTypes } from '../store/notificationStore'

export default function NotificationCenter() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const notifications = useNotificationStore((s) => s.notifications)
  const getUnreadCount = useNotificationStore((s) => s.getUnreadCount)
  const markAsRead = useNotificationStore((s) => s.markAsRead)
  const markAllAsRead = useNotificationStore((s) => s.markAllAsRead)

  const unreadCount = getUnreadCount()

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const timeAgo = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins}m ago`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `${hrs}h ago`
    const days = Math.floor(hrs / 24)
    if (days < 7) return `${days}d ago`
    return new Date(dateStr).toLocaleDateString()
  }

  const recent = notifications.slice(0, 8)
  const unread = notifications.filter((n) => !n.read)

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 text-stone-500 hover:text-agri-600 transition-colors rounded-xl hover:bg-stone-100"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-agri-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-1 w-80 bg-white rounded-2xl border border-stone-200/70 shadow-dropdown z-50 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-100">
              <h3 className="text-sm font-bold text-stone-800">Notifications</h3>
              <div className="flex items-center gap-2">
                {unread.length > 0 && (
                  <button onClick={markAllAsRead} className="text-xs text-agri-600 font-semibold hover:text-agri-700 transition-colors flex items-center gap-1">
                    <CheckCheck className="w-3 h-3" /> Mark all read
                  </button>
                )}
                <Link to="/notifications" onClick={() => setOpen(false)} className="text-xs text-stone-400 font-medium hover:text-stone-600 transition-colors">View all</Link>
              </div>
            </div>
            <div className="max-h-80 overflow-y-auto scrollbar-thin">
              {recent.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-stone-300">
                  <Bell className="w-8 h-8 mb-2" />
                  <p className="text-xs text-stone-400 font-medium">No notifications</p>
                </div>
              ) : (
                recent.map((n) => {
                  const nt = notificationTypes.find((t) => t.value === n.type)
                  return (
                    <button key={n.id} onClick={() => markAsRead(n.id)}
                      className={`w-full text-left flex items-start gap-3 px-4 py-3 hover:bg-stone-50 transition-colors ${n.read ? '' : 'bg-agri-50/40'}`}
                    >
                      <span className={`w-8 h-8 rounded-xl ${nt?.bg || 'bg-stone-100'} flex items-center justify-center text-sm shrink-0 ${nt?.color || 'text-stone-500'}`}>
                        {nt?.icon ? <nt.icon className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className={`text-xs ${n.read ? 'text-stone-600' : 'text-stone-900 font-semibold'}`}>{n.title}</p>
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-agri-500 shrink-0" />}
                        </div>
                        {n.message && <p className="text-xs text-stone-400 truncate mt-0.5">{n.message}</p>}
                        <p className="text-[11px] text-stone-300 mt-1 flex items-center gap-1">
                          <Clock className="w-2.5 h-2.5" /> {timeAgo(n.createdAt)}
                        </p>
                      </div>
                    </button>
                  )
                })
              )}
            </div>
            {notifications.length > 8 && (
              <Link to="/notifications" onClick={() => setOpen(false)} className="block text-center text-xs font-medium text-agri-600 py-3 border-t border-stone-100 hover:bg-stone-50 transition-colors">
                View all {notifications.length} notifications
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { useState, useRef, useEffect } from 'react'
import { Shield, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../store/authStore'
import { ROLE_LABELS, ROLE_COLORS } from '../lib/roles'

export default function UserMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const { user, profile, logout } = useAuthStore()
  const roleColors = ROLE_COLORS[profile?.role]

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  if (!user) return null

  const initial = (profile?.name || 'U').charAt(0).toUpperCase()

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm text-stone-600 hover:text-stone-800 transition-colors rounded-xl hover:bg-stone-100 p-1"
      >
        <div className="w-8 h-8 rounded-xl bg-linear-to-br from-agri-600 to-agri-500 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-agri-500/20">
          {initial}
        </div>
        <span className="hidden xl:block font-medium max-w-[100px] truncate">{profile?.name || 'User'}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-1 w-56 bg-white rounded-2xl border border-stone-200/70 shadow-dropdown z-50 overflow-hidden"
          >
            <div className="px-4 py-3.5 border-b border-stone-100">
              <p className="text-sm font-semibold text-stone-800 truncate">{profile?.name || 'User'}</p>
              <p className={`text-[11px] font-semibold ${roleColors?.color || 'text-stone-400'}`}>{ROLE_LABELS[profile?.role] || 'Staff'}</p>
              {profile?.email && <p className="text-xs text-stone-400 truncate mt-0.5">{profile.email}</p>}
            </div>
            <div className="py-1.5">
              <Link to="/users" onClick={() => setOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-xs text-stone-600 hover:bg-stone-50 transition-colors">
                <div className="w-7 h-7 rounded-lg bg-stone-100 flex items-center justify-center text-stone-400"><Shield className="w-3.5 h-3.5" /></div>
                <span className="font-medium">User Settings</span>
              </Link>
            </div>
            <div className="border-t border-stone-100 py-1.5">
              <button onClick={() => { setOpen(false); logout() }} className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-red-600 hover:bg-red-50 transition-colors">
                <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-400"><LogOut className="w-3.5 h-3.5" /></div>
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

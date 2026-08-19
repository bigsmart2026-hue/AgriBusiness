import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Trees, X, ChevronDown, LogOut, Moon, Sun,
  LayoutDashboard, PawPrint, Fish, Dog, Egg, ClipboardList,
  ShoppingBag, Boxes, ShoppingCart, Users, Truck,
  Banknote, Receipt, ChartColumn, Bell, Shield, Settings,
} from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { useTheme } from '../../hooks'
import { getNavGroupsForRole, ROLE_LABELS, ROLE_COLORS } from '../../lib/roles'
import { initials } from '../../lib/format'

const ICONS = {
  '/dashboard': LayoutDashboard,
  '/livestock': PawPrint,
  '/fish-farm': Fish,
  '/dogs': Dog,
  '/egg-production': Egg,
  '/farm-operations': ClipboardList,
  '/products': ShoppingBag,
  '/inventory': Boxes,
  '/orders': ShoppingCart,
  '/customers': Users,
  '/deliveries': Truck,
  '/sales': Banknote,
  '/expenses': Receipt,
  '/reports': ChartColumn,
  '/notifications': Bell,
  '/users': Shield,
  '/settings': Settings,
}

export default function Sidebar({ open, onClose }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const profile = useAuthStore((s) => s.profile)
  const logout = useAuthStore((s) => s.logout)
  const { theme, toggle } = useTheme()

  const role = profile?.role
  const roleColors = ROLE_COLORS[role]
  const groups = getNavGroupsForRole(role)
  const [collapsed, setCollapsed] = useState({})

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/')

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  return (
    <>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-stone-950/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 w-64 h-screen bg-cream-50 flex flex-col border-r border-stone-900/5 transition-transform duration-200 ease-out shrink-0
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-stone-900/5 shrink-0">
          <Link to="/dashboard" className="flex items-center gap-2.5 px-1" onClick={onClose}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-agri-700 to-agri-500 flex items-center justify-center shadow-sm shadow-agri-900/20">
              <Trees className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800 leading-tight">AgriBusiness</p>
              <p className="text-[11px] font-medium text-stone-400 uppercase tracking-wider">Farm Dashboard</p>
            </div>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-xl text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin space-y-5">
          {groups.map((group) => {
            const groupActive = group.items.some((item) => isActive(item.href))
            const isCollapsed = collapsed[group.label]

            return (
              <div key={group.label}>
                <button
                  onClick={() => setCollapsed((p) => ({ ...p, [group.label]: !p[group.label] }))}
                  className="flex items-center justify-between w-full px-2 mb-1 group"
                  aria-expanded={!isCollapsed}
                >
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      groupActive ? 'text-agri-700' : 'text-stone-400'
                    }`}
                  >
                    {group.label}
                  </span>
                  <ChevronDown
                    className={`w-3 h-3 text-stone-300 transition-transform duration-200 ${isCollapsed ? '-rotate-90' : ''}`}
                  />
                </button>

                {!isCollapsed && (
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const active = isActive(item.href)
                      const Icon = ICONS[item.href]
                      return (
                        <Link
                          key={item.href}
                          to={item.href}
                          onClick={() => {
                            if (window.innerWidth < 1024) onClose()
                          }}
                          className={`group flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 relative ${
                            active ? 'text-white' : 'text-stone-500 hover:text-stone-800 hover:bg-stone-50'
                          }`}
                          aria-current={active ? 'page' : undefined}
                        >
                          {active && (
                            <motion.div
                              layoutId="sidebar-active-pill"
                              className="absolute inset-0 bg-gradient-to-r from-agri-600 to-agri-500 rounded-xl shadow-sm shadow-agri-500/25"
                              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                            />
                          )}
                          {Icon && (
                            <Icon
                              className={`w-4.5 h-4.5 shrink-0 relative z-10 ${
                                active ? 'text-white' : 'text-stone-400 group-hover:text-stone-600'
                              }`}
                            />
                          )}
                          <span className="relative z-10 truncate">{item.label}</span>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        <div className="border-t border-stone-900/5 p-3 shrink-0">
          <div className="flex items-center gap-2 px-2 py-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-agri-700 to-agri-500 flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-sm shadow-agri-900/20">
              {initials(profile?.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-stone-800 truncate">{profile?.name || 'User'}</p>
              {role && (
                <p className={`text-[11px] font-medium uppercase tracking-wider ${roleColors?.color || 'text-stone-400'}`}>
                  {ROLE_LABELS[role]}
                </p>
              )}
            </div>
            <button
              onClick={toggle}
              className="p-1.5 text-stone-400 hover:text-harvest-600 rounded-lg hover:bg-stone-100 transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={handleLogout}
              className="p-1.5 text-stone-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
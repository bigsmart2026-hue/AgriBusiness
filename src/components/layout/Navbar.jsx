import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, X, ShoppingCart, Bell, LogOut, Moon, Sun, LayoutDashboard } from 'lucide-react'
import logo from '../../images/AgriBridge_Hub_logo.png'
import { useCartStore } from '../../store/cartStore'
import { useNotificationStore } from '../../store/notificationStore'
import { useAuthStore } from '../../store/authStore'
import { useTheme } from '../../hooks'
import { ROLE_LABELS, ROLE_COLORS } from '../../lib/roles'
import CartDrawer from '../CartDrawer'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'About Us', href: '/about' },
  { label: 'Farm Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  const itemCount = useCartStore((s) => s.getItemCount())
  const notifCount = useNotificationStore((s) => s.getUnreadCount())
  const { user, profile, loading, logout } = useAuthStore()
  const { theme, toggle } = useTheme()

  useEffect(() => setOpen(false), [pathname])

  const roleColors = ROLE_COLORS[profile?.role]
  const isStaff = profile?.role && profile.role !== 'customer'

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/40 shadow-lg shadow-stone-900/5 supports-[backdrop-filter]:bg-white/45">
        <div className="container-max flex items-center h-16 px-4 sm:px-6 lg:px-8 gap-4">
          <Link to="/" className="shrink-0 flex items-center gap-2">
            <img src={logo} alt="AgriBusiness" className="h-9 w-auto" />
          </Link>

          <nav className="hidden md:flex flex-1 items-center justify-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:rounded-full after:transition-all ${
                    active
                      ? 'text-agri-700 after:w-full after:bg-harvest-500'
                      : 'text-stone-700 hover:text-agri-700 after:w-0 hover:after:w-full after:bg-harvest-500'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="hidden md:flex items-center gap-1 ml-auto">
            <IconButton label="Toggle theme" onClick={toggle}>
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </IconButton>
            {isStaff && (
              <IconButton label="Dashboard" onClick={() => navigate('/dashboard')}>
                <LayoutDashboard className="w-4.5 h-4.5" />
              </IconButton>
            )}
            <IconButton label="Notifications" onClick={() => navigate('/notifications')} badge={notifCount}>
              <Bell className="w-4.5 h-4.5" />
            </IconButton>
            <IconButton label="Open cart" onClick={() => setCartOpen(true)} badge={itemCount}>
              <ShoppingCart className="w-4.5 h-4.5" />
            </IconButton>

            {!loading &&
              (user ? (
                <div className="flex items-center gap-1.5 ml-2">
                  <Link
                    to={isStaff ? '/dashboard' : '/my-orders'}
                    className="flex items-center gap-2 text-xs font-medium text-stone-700 bg-white/70 hover:bg-white border border-stone-200/70 rounded-xl pl-1.5 pr-3 py-1 transition-colors"
                  >
                    <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-agri-600 to-agri-500 flex items-center justify-center text-white text-[10px] font-bold">
                      {(profile?.name || 'U').charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-[90px] truncate">{profile?.name?.split(' ')[0] || 'User'}</span>
                    {profile?.role && (
                      <span className={`hidden lg:inline text-[10px] font-semibold uppercase tracking-wide ${roleColors?.color || 'text-stone-400'}`}>
                        {ROLE_LABELS[profile.role]}
                      </span>
                    )}
                  </Link>
                  <button
                    onClick={() => logout()}
                    className="p-2 text-stone-500 hover:text-red-500 rounded-lg hover:bg-red-50/70 transition-colors"
                    aria-label="Sign out"
                    title="Sign out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="ml-2 inline-flex items-center gap-2 bg-gradient-to-b from-agri-600 to-agri-700 text-white text-sm font-semibold px-4 py-2 rounded-xl shadow-sm shadow-agri-900/20 hover:from-agri-500 hover:to-agri-600 transition-all active:scale-[0.98]"
                >
                  Sign In
                </Link>
              ))}
          </div>

          <div className="flex items-center gap-1 md:hidden ml-auto">
            <IconButton label="Toggle theme" onClick={toggle}>
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </IconButton>
            <IconButton label="Open cart" onClick={() => setCartOpen(true)} badge={itemCount}>
              <ShoppingCart className="w-5 h-5" />
            </IconButton>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-stone-600 hover:bg-stone-100 rounded-xl transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden bg-white/70 backdrop-blur-2xl backdrop-saturate-150 border-t border-white/40">
            <div className="flex flex-col px-4 py-4 gap-1">
              {!loading && !user && (
                <Link to="/login" className="btn-primary w-full justify-center mb-2">
                  Sign In
                </Link>
              )}
              {!loading && user && (
                <div className="flex items-center justify-between bg-white border border-stone-200/70 rounded-xl px-3 py-2.5 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-agri-600 to-agri-500 flex items-center justify-center text-white text-xs font-bold">
                      {(profile?.name || 'U').charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-stone-800">{profile?.name}</p>
                      {profile?.role && (
                        <p className={`text-[11px] font-medium ${roleColors?.color || 'text-stone-400'}`}>
                          {ROLE_LABELS[profile.role]}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => { logout(); setOpen(false) }}
                    className="text-stone-400 hover:text-red-500 transition-colors"
                    aria-label="Sign out"
                  >
                    <LogOut className="w-4.5 h-4.5" />
                  </button>
                </div>
              )}
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                    pathname === item.href ? 'text-agri-700 bg-agri-50' : 'text-stone-600 hover:text-agri-700 hover:bg-stone-50'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              {!loading && user && (
                <Link
                  to={isStaff ? '/dashboard' : '/my-orders'}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 text-sm font-medium text-stone-600 hover:text-agri-700 rounded-xl transition-colors flex items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" /> {isStaff ? 'Dashboard' : 'My Orders'}
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

function IconButton({ children, onClick, label, badge }) {
  return (
    <button
      onClick={onClick}
      className="relative p-2 text-stone-600 hover:text-agri-700 rounded-xl hover:bg-white/80 transition-colors"
      aria-label={label}
      title={label}
    >
      {children}
      {badge > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-harvest-500 text-harvest-ink text-[11px] font-bold rounded-full flex items-center justify-center shadow-sm">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  )
}
import { useState, useEffect, useRef } from 'react'
import { Search, Menu, Trees, ShoppingCart } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './Sidebar'
import NotificationCenter from '../NotificationCenter'
import UserMenu from '../UserMenu'
import { useCartStore } from '../../store/cartStore'
import { motion, AnimatePresence } from 'framer-motion'

const QUICK_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'Orders', href: '/orders' },
  { label: 'Inventory', href: '/inventory' },
  { label: 'Customers', href: '/customers' },
  { label: 'Livestock', href: '/livestock' },
  { label: 'Fish Farm', href: '/fish-farm' },
  { label: 'Dogs', href: '/dogs' },
  { label: 'Settings', href: '/settings' },
]

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const itemCount = useCartStore((s) => s.getItemCount())

  useEffect(() => {
    setSidebarOpen(false)
    setSearchOpen(false)
    setSearchQuery('')
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const filtered = QUICK_LINKS.filter((item) =>
    item.label.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="flex min-h-screen bg-surface overflow-x-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header
          className={`sticky top-0 z-30 h-16 bg-cream-50/80 backdrop-blur-xl border-b transition-shadow ${
            scrolled ? 'shadow-sm border-stone-900/10' : 'border-stone-900/[0.06]'
          }`}
        >
          <div className="h-full px-4 lg:px-6 flex items-center gap-4">
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 -ml-2 text-stone-500 hover:text-stone-800 rounded-xl hover:bg-stone-100 transition-colors"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link to="/" className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-agri-500 to-emerald-600 flex items-center justify-center">
                  <Trees className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-sm font-bold text-stone-800">AgriBusiness</span>
              </Link>
            </div>

            <div ref={searchRef} className="hidden sm:block relative flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search products, orders, customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  className="w-full h-9 pl-9 pr-4 text-sm rounded-xl bg-stone-100 border border-transparent outline-none text-stone-700 placeholder:text-stone-400 focus:bg-white focus:ring-2 focus:ring-agri-500/20 focus:border-agri-400 transition-all"
                />
              </div>
              <AnimatePresence>
                {searchOpen && searchQuery && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute top-full mt-1 left-0 right-0 bg-white rounded-xl border border-stone-200/70 shadow-dropdown z-50 py-1.5"
                  >
                    {filtered.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-stone-400">No results found</p>
                    ) : (
                      filtered.map((item) => (
                        <button
                          key={item.href}
                          onClick={() => {
                            navigate(item.href)
                            setSearchOpen(false)
                            setSearchQuery('')
                          }}
                          className="w-full text-left px-4 py-2 text-sm text-stone-600 hover:bg-stone-50 hover:text-stone-800 transition-colors flex items-center gap-2"
                        >
                          <Search className="w-3 h-3 text-stone-400" />
                          {item.label}
                        </button>
                      ))
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-1 ml-auto">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200/50 mr-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">Farm Healthy</span>
              </div>

              <Link
                to="/cart"
                className="relative p-2 text-stone-500 hover:text-agri-600 transition-colors rounded-xl hover:bg-stone-100"
                aria-label="Cart"
              >
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-agri-600 text-white text-[11px] font-bold rounded-full flex items-center justify-center">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>

              <NotificationCenter />
              <UserMenu />
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0 p-4 lg:p-6 xl:p-8">{children}</main>
      </div>
    </div>
  )
}
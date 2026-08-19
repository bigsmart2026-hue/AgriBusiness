import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import ProtectedRoute from './components/ProtectedRoute'
import CustomerRoute from './components/CustomerRoute'
import ErrorBoundary from './components/ErrorBoundary'
import PublicLayout from './components/layout/PublicLayout'
import AdminLayout from './components/layout/AdminLayout'
import { ROLES } from './lib/roles'
import { FullPageSpinner } from './components/ui/Spinner'
import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = lazy(() => import('./pages/Home'))
const Shop = lazy(() => import('./pages/Shop'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderConfirmation = lazy(() => import('./pages/OrderConfirmation'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Gallery = lazy(() => import('./pages/Gallery'))
const MyOrders = lazy(() => import('./pages/MyOrders'))
const OrderTracking = lazy(() => import('./pages/OrderTracking'))
const AuthGateway = lazy(() => import('./pages/AuthGateway'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Products = lazy(() => import('./pages/Products'))
const Orders = lazy(() => import('./pages/Orders'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Livestock = lazy(() => import('./pages/Livestock'))
const FishFarm = lazy(() => import('./pages/FishFarm'))
const Dogs = lazy(() => import('./pages/Dogs'))
const EggProduction = lazy(() => import('./pages/EggProduction'))
const FarmOperations = lazy(() => import('./pages/FarmOperations'))
const Sales = lazy(() => import('./pages/Sales'))
const Expenses = lazy(() => import('./pages/Expenses'))
const Deliveries = lazy(() => import('./pages/Deliveries'))
const Customers = lazy(() => import('./pages/Customers'))
const Reports = lazy(() => import('./pages/Reports'))
const Notifications = lazy(() => import('./pages/Notifications'))
const Users = lazy(() => import('./pages/Users'))
const Settings = lazy(() => import('./pages/Settings'))

const ALL_ROLES = [
  ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER, ROLES.INVENTORY_MANAGER,
  ROLES.SALES_STAFF, ROLES.ACCOUNTANT, ROLES.DELIVERY_STAFF,
]

function AuthInit({ children }) {
  const init = useAuthStore((s) => s.init)
  const loading = useAuthStore((s) => s.loading)
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    const unsub = init()
    const timer = setTimeout(() => setTimedOut(true), 8000)
    return () => {
      unsub?.()
      clearTimeout(timer)
    }
  }, [init])

  if (loading && !timedOut) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center">
        <FullPageSpinner message="Getting the farm ready..." />
      </div>
    )
  }

  return children
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function NotFound() {
  return (
    <PublicLayout>
      <div className="container-max px-4 py-24 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-300 mb-5">
          <FileQuestion className="w-8 h-8" />
        </div>
        <h1 className="display-serif text-3xl text-stone-800">Page not found</h1>
        <p className="text-sm text-stone-500 mt-2 max-w-sm">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className="btn-primary mt-6">Back to Home</Link>
      </div>
    </PublicLayout>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        <AuthInit>
          <Suspense fallback={<div className="min-h-screen bg-surface"><FullPageSpinner /></div>}>
            <Routes>
              <Route path="/login" element={<AuthGateway />} />

              <Route path="/" element={<CustomerRoute><PublicLayout><Home /></PublicLayout></CustomerRoute>} />
              <Route path="/shop" element={<PublicLayout><Shop /></PublicLayout>} />
              <Route path="/shop/product/:slug" element={<PublicLayout><ProductDetail /></PublicLayout>} />
              <Route path="/cart" element={<PublicLayout><Cart /></PublicLayout>} />
              <Route path="/checkout" element={<CustomerRoute><PublicLayout><Checkout /></PublicLayout></CustomerRoute>} />
              <Route path="/order-confirmation" element={<PublicLayout><OrderConfirmation /></PublicLayout>} />
              <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
              <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
              <Route path="/gallery" element={<PublicLayout><Gallery /></PublicLayout>} />
              <Route path="/my-orders" element={<CustomerRoute><PublicLayout><MyOrders /></PublicLayout></CustomerRoute>} />
              <Route path="/order-tracking" element={<CustomerRoute><PublicLayout><OrderTracking /></PublicLayout></CustomerRoute>} />

              <Route path="/dashboard" element={<ProtectedRoute roles={ALL_ROLES}><AdminLayout><Dashboard /></AdminLayout></ProtectedRoute>} />
              <Route path="/products" element={<ProtectedRoute><AdminLayout><Products /></AdminLayout></ProtectedRoute>} />
              <Route path="/orders" element={<ProtectedRoute><AdminLayout><Orders /></AdminLayout></ProtectedRoute>} />
              <Route path="/inventory" element={<ProtectedRoute><AdminLayout><Inventory /></AdminLayout></ProtectedRoute>} />
              <Route path="/livestock" element={<ProtectedRoute><AdminLayout><Livestock /></AdminLayout></ProtectedRoute>} />
              <Route path="/fish-farm" element={<ProtectedRoute><AdminLayout><FishFarm /></AdminLayout></ProtectedRoute>} />
              <Route path="/dogs" element={<ProtectedRoute><AdminLayout><Dogs /></AdminLayout></ProtectedRoute>} />
              <Route path="/egg-production" element={<ProtectedRoute><AdminLayout><EggProduction /></AdminLayout></ProtectedRoute>} />
              <Route path="/farm-operations" element={<ProtectedRoute><AdminLayout><FarmOperations /></AdminLayout></ProtectedRoute>} />
              <Route path="/sales" element={<ProtectedRoute><AdminLayout><Sales /></AdminLayout></ProtectedRoute>} />
              <Route path="/expenses" element={<ProtectedRoute><AdminLayout><Expenses /></AdminLayout></ProtectedRoute>} />
              <Route path="/deliveries" element={<ProtectedRoute><AdminLayout><Deliveries /></AdminLayout></ProtectedRoute>} />
              <Route path="/customers" element={<ProtectedRoute><AdminLayout><Customers /></AdminLayout></ProtectedRoute>} />
              <Route path="/reports" element={<ProtectedRoute><AdminLayout><Reports /></AdminLayout></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><AdminLayout><Notifications /></AdminLayout></ProtectedRoute>} />
              <Route path="/users" element={<ProtectedRoute requiredRole={ROLES.SUPER_ADMIN}><AdminLayout><Users /></AdminLayout></ProtectedRoute>} />
              <Route path="/settings" element={<ProtectedRoute requiredRole={ROLES.SUPER_ADMIN}><AdminLayout><Settings /></AdminLayout></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthInit>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
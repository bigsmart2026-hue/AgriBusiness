export const DELIVERY_FEE = 1500
export const FREE_DELIVERY_THRESHOLD = 10000

export const DISCOUNT_CODES = {
  FARM10: { type: 'percentage', value: 10, label: 'FARM10' },
  FRESH20: { type: 'fixed', value: 2000, label: 'FRESH20' },
  FREEDEL: { type: 'free_delivery', value: 0, label: 'FREEDEL' },
}

export const ORDER_STATUSES = [
  { value: 'Pending', label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200' },
  { value: 'Processing', label: 'Processing', color: 'text-sky-700', bg: 'bg-sky-50', border: 'border-sky-200' },
  { value: 'Shipped', label: 'Shipped', color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200' },
  { value: 'Delivered', label: 'Delivered', color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' },
  { value: 'Cancelled', label: 'Cancelled', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200' },
]

export const PAYMENT_METHODS = [
  { value: 'cash', label: 'Cash' },
  { value: 'transfer', label: 'Bank Transfer' },
  { value: 'pos', label: 'POS' },
  { value: 'ussd', label: 'USSD' },
  { value: 'credit', label: 'Credit' },
  { value: 'other', label: 'Other' },
]

export const PAYMENT_STATUSES = [
  { value: 'paid', label: 'Paid', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  { value: 'pending', label: 'Pending', color: 'text-amber-700', bg: 'bg-amber-50' },
  { value: 'partial', label: 'Partial', color: 'text-blue-700', bg: 'bg-blue-50' },
]

export const DELIVERY_STATUSES = [
  { value: 'pending', label: 'Pending', color: 'text-stone-600', bg: 'bg-stone-100' },
  { value: 'assigned', label: 'Assigned', color: 'text-blue-700', bg: 'bg-blue-50' },
  { value: 'picked-up', label: 'Picked Up', color: 'text-purple-700', bg: 'bg-purple-50' },
  { value: 'out-for-delivery', label: 'Out for Delivery', color: 'text-amber-700', bg: 'bg-amber-50' },
  { value: 'delivered', label: 'Delivered', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  { value: 'failed', label: 'Failed', color: 'text-red-700', bg: 'bg-red-50' },
  { value: 'cancelled', label: 'Cancelled', color: 'text-stone-500', bg: 'bg-stone-100' },
]

export const DELIVERY_FLOW = ['pending', 'assigned', 'picked-up', 'out-for-delivery', 'delivered']

export const DRIVER_NAMES = [
  'Chidi Okonkwo', 'Musa Bello', 'Tunde Adebayo', 'Emeka Nnamdi',
  'Bisi Ogun', 'Kofi Mensah', 'Segun Alabi', 'Ibrahim Danjuma',
]

export const ACCOUNT_STATUSES = [
  { value: 'active', label: 'Active', color: 'text-emerald-700', bg: 'bg-emerald-50' },
  { value: 'inactive', label: 'Inactive', color: 'text-stone-500', bg: 'bg-stone-100' },
  { value: 'blocked', label: 'Blocked', color: 'text-red-700', bg: 'bg-red-50' },
]

export const FARM_LOCATIONS = [
  'Pen A', 'Pen B', 'Pen C', 'Pen D',
  'Pond 1', 'Pond 2', 'Pond 3', 'Pond 4',
  'Hatchery', 'Brooder House', 'Grow-out House',
  'Feed Store', 'Cold Room', 'Packing Area',
  'Quarantine', 'Main Barn', 'Field 1', 'Field 2',
  'Workshop', 'General',
]

export const DEMO_USER_ACCOUNTS = [
  { email: 'admin@agribusiness.com', password: 'admin123', label: 'Super Admin' },
  { email: 'farm@agribusiness.com', password: 'farm123', label: 'Farm Manager' },
  { email: 'inventory@agribusiness.com', password: 'inv123', label: 'Inventory Manager' },
  { email: 'sales@agribusiness.com', password: 'sales123', label: 'Sales Staff' },
  { email: 'accountant@agribusiness.com', password: 'acc123', label: 'Accountant' },
  { email: 'delivery@agribusiness.com', password: 'del123', label: 'Delivery Staff' },
]
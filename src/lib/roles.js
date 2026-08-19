export const ROLES = {
  CUSTOMER: 'customer',
  SUPER_ADMIN: 'super-admin',
  FARM_MANAGER: 'farm-manager',
  INVENTORY_MANAGER: 'inventory-manager',
  SALES_STAFF: 'sales-staff',
  ACCOUNTANT: 'accountant',
  DELIVERY_STAFF: 'delivery-staff',
}

export const ROLE_LABELS = {
  customer: 'Customer',
  'super-admin': 'Super Admin',
  'farm-manager': 'Farm Manager',
  'inventory-manager': 'Inventory Manager',
  'sales-staff': 'Sales Staff',
  accountant: 'Accountant',
  'delivery-staff': 'Delivery Staff',
}

export const ROLE_COLORS = {
  customer: { color: 'text-agri-600', bg: 'bg-agri-100' },
  'super-admin': { color: 'text-red-600', bg: 'bg-red-100' },
  'farm-manager': { color: 'text-green-600', bg: 'bg-green-100' },
  'inventory-manager': { color: 'text-blue-600', bg: 'bg-blue-100' },
  'sales-staff': { color: 'text-emerald-600', bg: 'bg-emerald-100' },
  accountant: { color: 'text-purple-600', bg: 'bg-purple-100' },
  'delivery-staff': { color: 'text-orange-600', bg: 'bg-orange-100' },
}

export const roleOptions = Object.entries(ROLES).map(([key, value]) => ({
  value,
  label: ROLE_LABELS[value] || key,
  ...ROLE_COLORS[value],
}))

const routePermissions = {
  '/dashboard': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER, ROLES.INVENTORY_MANAGER, ROLES.SALES_STAFF, ROLES.ACCOUNTANT, ROLES.DELIVERY_STAFF],
  '/products': [ROLES.SUPER_ADMIN, ROLES.INVENTORY_MANAGER],
  '/inventory': [ROLES.SUPER_ADMIN, ROLES.INVENTORY_MANAGER],
  '/orders': [ROLES.SUPER_ADMIN, ROLES.SALES_STAFF],
  '/livestock': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER],
  '/fish-farm': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER],
  '/dogs': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER],
  '/egg-production': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER],
  '/farm-operations': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER],
  '/customers': [ROLES.SUPER_ADMIN, ROLES.SALES_STAFF],
  '/sales': [ROLES.SUPER_ADMIN, ROLES.SALES_STAFF],
  '/expenses': [ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
  '/deliveries': [ROLES.SUPER_ADMIN, ROLES.DELIVERY_STAFF],
  '/reports': [ROLES.SUPER_ADMIN, ROLES.ACCOUNTANT],
  '/notifications': [ROLES.SUPER_ADMIN, ROLES.FARM_MANAGER, ROLES.INVENTORY_MANAGER, ROLES.SALES_STAFF, ROLES.ACCOUNTANT, ROLES.DELIVERY_STAFF],
  '/users': [ROLES.SUPER_ADMIN],
  '/settings': [ROLES.SUPER_ADMIN],
}

export function canAccess(role, path) {
  const exact = routePermissions[path]
  if (exact) {
    if (role === ROLES.SUPER_ADMIN) return true
    return exact.includes(role)
  }
  for (const [route, roles] of Object.entries(routePermissions)) {
    if (path.startsWith(route + '/')) {
      if (role === ROLES.SUPER_ADMIN) return true
      return roles.includes(role)
    }
  }
  return true
}

export const NAV_GROUPS = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/dashboard' }],
  },
  {
    label: 'Farm Management',
    items: [
      { label: 'Livestock', href: '/livestock' },
      { label: 'Fish Farm', href: '/fish-farm' },
      { label: 'Dogs', href: '/dogs' },
      { label: 'Egg Production', href: '/egg-production' },
      { label: 'Farm Activities', href: '/farm-operations' },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { label: 'Products', href: '/products' },
      { label: 'Inventory', href: '/inventory' },
      { label: 'Orders', href: '/orders' },
      { label: 'Customers', href: '/customers' },
      { label: 'Deliveries', href: '/deliveries' },
    ],
  },
  {
    label: 'Finance',
    items: [
      { label: 'Sales', href: '/sales' },
      { label: 'Expenses', href: '/expenses' },
      { label: 'Reports', href: '/reports' },
    ],
  },
  {
    label: 'System',
    items: [
      { label: 'Notifications', href: '/notifications' },
      { label: 'Staff & Roles', href: '/users' },
      { label: 'Settings', href: '/settings' },
    ],
  },
]

export function getNavGroupsForRole(role) {
  return NAV_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => canAccess(role, item.href)),
  })).filter((group) => group.items.length > 0)
}

export const APP_NAME = 'AgriBusiness'
export const APP_TAGLINE = 'Fresh from the farm'
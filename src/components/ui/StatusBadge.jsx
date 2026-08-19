import Badge from './Badge'

const statusMap = {
  // Livestock
  Healthy: { label: 'Healthy', variant: 'success' },
  Sick: { label: 'Sick', variant: 'error' },
  Recovering: { label: 'Recovering', variant: 'warning' },
  // Inventory
  InStock: { label: 'In Stock', variant: 'success' },
  'In Stock': { label: 'In Stock', variant: 'success' },
  OutOfStock: { label: 'Out of Stock', variant: 'error' },
  'Out of Stock': { label: 'Out of Stock', variant: 'error' },
  LowStock: { label: 'Low Stock', variant: 'warning' },
  'Low Stock': { label: 'Low Stock', variant: 'warning' },
  // Orders
  Pending: { label: 'Pending', variant: 'warning' },
  Confirmed: { label: 'Confirmed', variant: 'info' },
  Shipped: { label: 'Shipped', variant: 'info' },
  Delivered: { label: 'Delivered', variant: 'success' },
  Cancelled: { label: 'Cancelled', variant: 'error' },
  // Expenses
  Paid: { label: 'Paid', variant: 'success' },
  Unpaid: { label: 'Unpaid', variant: 'error' },
  Overdue: { label: 'Overdue', variant: 'error' },
  // General
  Active: { label: 'Active', variant: 'success' },
  Inactive: { label: 'Inactive', variant: 'error' },
  Completed: { label: 'Completed', variant: 'success' },
  Failed: { label: 'Failed', variant: 'error' },
  Processing: { label: 'Processing', variant: 'warning' },
}

export default function StatusBadge({ status, dot = true, className = '' }) {
  const config = statusMap[status] || { label: status || 'Unknown', variant: 'default' }
  return (
    <Badge variant={config.variant} dot={dot} className={className}>
      {config.label}
    </Badge>
  )
}

import { COLLECTIONS, create, read, update, list, getOrdersByCustomer, getOrdersByStatus, getRecentOrders } from '../lib/db'

/*
  ORDER SCHEMA — orders/{orderId}
  {
    customerId: "user123",
    items: [
      {
        productId: "product123",
        name: "Live Broiler Chicken",
        quantity: 5,
        priceAtPurchase: 15000   // saved at order time, never changes
      }
    ],
    subtotal: 75000,
    deliveryFee: 3000,
    total: 78000,
    paymentMethod: "transfer",
    paymentStatus: "paid",
    orderStatus: "processing",   // pending -> confirmed -> processing -> shipped -> delivered -> completed
    deliveryAddress: {
      street: "123 Farm Road",
      city: "Abuja",
      state: "FCT",
      phone: "+234 800 0000"
    },
    notes: "",
    staff: "",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
*/

export { getOrdersByCustomer, getOrdersByStatus, getRecentOrders }

export async function createOrder(data) {
  const items = (data.items || []).map((item) => ({
    productId: item.productId || '',
    name: item.productName || item.name || '',
    quantity: Number(item.quantity) || 0,
    priceAtPurchase: Number(item.unitPrice || item.priceAtPurchase || 0),
  }))
  return create(COLLECTIONS.ORDERS, {
    ...data,
    items,
    subtotal: Number(data.subtotal) || items.reduce((s, i) => s + i.priceAtPurchase * i.quantity, 0),
    total: Number(data.total) || 0,
    orderStatus: data.orderStatus || 'pending',
    paymentStatus: data.paymentStatus || 'pending',
  })
}

export async function getOrder(id) {
  return read(COLLECTIONS.ORDERS, id)
}

export async function updateOrder(id, data) {
  return update(COLLECTIONS.ORDERS, id, data)
}

export async function getAllOrders() {
  return list(COLLECTIONS.ORDERS, { orderBy: { field: 'createdAt', dir: 'desc' } })
}

export async function getOrdersByDateRange(startDate, endDate) {
  const all = await getAllOrders()
  return all.filter((o) => {
    const d = o.createdAt?.toDate ? o.createdAt.toDate() : new Date(o.createdAt)
    return d >= new Date(startDate) && d <= new Date(endDate)
  })
}

export async function getSalesStats() {
  const orders = await getAllOrders()
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0)
  const totalOrders = orders.length
  const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0
  return { totalRevenue, totalOrders, avgOrderValue }
}

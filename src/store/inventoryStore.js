import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products, shopCategories } from '../data/shop'
import { parsePrice } from './cartStore'

const getCategoryForProduct = (product) => {
  for (const cat of shopCategories) {
    if (cat.subcategories.some((s) => s.id === product.category || s.id === product.subcategoryId)) {
      return cat.title
    }
  }
  return 'General'
}

const initialInventory = () =>
  products.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    category: getCategoryForProduct(p),
    categoryId: p.category,
    stockQuantity: p.stockQuantity,
    unit: p.unit,
    minimumStock: p.minimumStock,
    price: p.price,
    priceNum: parsePrice(p.price),
    isLiveStock: p.isLiveStock,
    isAvailable: p.isAvailable,
    status: p.status,
    lastUpdated: new Date().toISOString(),
  }))

export const useInventoryStore = create(
  persist(
    (set, get) => ({
      items: initialInventory(),
      movements: [],

      updateItem: (productId, updates) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId ? { ...i, ...updates, lastUpdated: new Date().toISOString() } : i
          ),
        })),

      getStats: () => {
        const items = get().items
        const totalItems = items.length
        const totalValue = items.reduce((sum, i) => sum + i.priceNum * i.stockQuantity, 0)
        const lowStock = items.filter((i) => i.stockQuantity > 0 && i.stockQuantity <= i.minimumStock).length
        const outOfStock = items.filter((i) => i.stockQuantity === 0).length
        return { totalItems, totalValue, lowStock, outOfStock }
      },

      addStock: (productId, quantity, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity + quantity, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'add',
              productId,
              productName: item.name,
              quantity,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity + quantity,
              note: note || `Added ${quantity} ${item.unit}(s)`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      removeStock: (productId, quantity, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const actualQty = Math.min(quantity, item.stockQuantity)
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity - actualQty, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'remove',
              productId,
              productName: item.name,
              quantity: actualQty,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity - actualQty,
              note: note || `Removed ${actualQty} ${item.unit}(s)`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      adjustStock: (productId, newQuantity, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item || newQuantity < 0) return
        const diff = newQuantity - item.stockQuantity
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: newQuantity, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'adjust',
              productId,
              productName: item.name,
              quantity: diff,
              previousStock: item.stockQuantity,
              newStock: newQuantity,
              note: note || `Adjusted to ${newQuantity} ${item.unit}(s)`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      transferStock: (productId, quantity, destination, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const actualQty = Math.min(quantity, item.stockQuantity)
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity - actualQty, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'transfer',
              productId,
              productName: item.name,
              quantity: actualQty,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity - actualQty,
              destination,
              note: note || `Transferred ${actualQty} ${item.unit}(s) to ${destination}`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      recordDamage: (productId, quantity, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const actualQty = Math.min(quantity, item.stockQuantity)
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity - actualQty, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'damage',
              productId,
              productName: item.name,
              quantity: actualQty,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity - actualQty,
              note: note || `Recorded ${actualQty} ${item.unit}(s) as damaged`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      recordLoss: (productId, quantity, note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const actualQty = Math.min(quantity, item.stockQuantity)
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity - actualQty, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'loss',
              productId,
              productName: item.name,
              quantity: actualQty,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity - actualQty,
              note: note || `Recorded ${actualQty} ${item.unit}(s) as lost`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },

      recordMortality: (productId, quantity, cause = '', note = '') => {
        const item = get().items.find((i) => i.id === productId)
        if (!item) return
        const actualQty = Math.min(quantity, item.stockQuantity)
        const timestamp = new Date().toISOString()
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId
              ? { ...i, stockQuantity: i.stockQuantity - actualQty, lastUpdated: timestamp }
              : i
          ),
          movements: [
            {
              id: Date.now(),
              type: 'mortality',
              productId,
              productName: item.name,
              quantity: actualQty,
              previousStock: item.stockQuantity,
              newStock: item.stockQuantity - actualQty,
              cause,
              note: note || `Recorded ${actualQty} ${item.unit}(s) mortality${cause ? ` (cause: ${cause})` : ''}`,
              timestamp,
            },
            ...state.movements,
          ],
        }))
      },
    }),
    { name: 'agri-inventory', version: 2 }
  )
)

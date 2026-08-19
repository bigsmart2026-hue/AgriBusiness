import { COLLECTIONS, create, createWithId, read, update, remove, list, getProductBySlug, getLowStockProducts, getFeaturedProducts } from '../lib/db'

/*
  PRODUCT SCHEMA — products/{productId}
  {
    name: "Live Broiler Chicken",
    slug: "live-broiler-chicken",
    categoryId: "poultry",
    price: 15000,
    unit: "bird",
    stockQuantity: 120,
    minimumStock: 20,
    isLiveStock: true,
    isAvailable: true,
    featured: true,
    images: [],
    description: "...",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
*/

export { getProductBySlug, getLowStockProducts, getFeaturedProducts }

export async function createProduct(data) {
  return create(COLLECTIONS.PRODUCTS, data)
}

export async function createProductWithId(id, data) {
  return createWithId(COLLECTIONS.PRODUCTS, id, data)
}

export async function getProduct(id) {
  return read(COLLECTIONS.PRODUCTS, id)
}

export async function updateProduct(id, data) {
  return update(COLLECTIONS.PRODUCTS, id, data)
}

export async function deleteProduct(id) {
  return remove(COLLECTIONS.PRODUCTS, id)
}

export async function getAllProducts() {
  return list(COLLECTIONS.PRODUCTS)
}

export async function getProductsByCategory(categoryId) {
  return list(COLLECTIONS.PRODUCTS, { where: [['categoryId', '==', categoryId]] })
}

export async function getAvailableProducts() {
  return list(COLLECTIONS.PRODUCTS, { where: [['isAvailable', '==', true]] })
}

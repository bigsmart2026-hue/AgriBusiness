import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Package, Search } from 'lucide-react'
import { motion } from 'framer-motion'
import ShopSidebar from '../components/ShopSidebar'
import ProductCard from '../components/ProductCard'
import { products, shopCategories } from '../data/shop'
import EmptyState from '../components/ui/EmptyState'

export default function Shop() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const cat = searchParams.get('cat')
    setActiveCategory(cat)
  }, [searchParams])

  const filtered = useMemo(() => {
    let result = products

    if (activeCategory) {
      result = result.filter((p) => {
        if (p.category === activeCategory) return true
        const cat = shopCategories.find((c) => c.id === activeCategory)
        if (cat) return cat.subcategories.some((s) => s.id === p.category)
        return false
      })
    }

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }

    return result
  }, [activeCategory, search])

  const getCategoryTitle = () => {
    if (!activeCategory) return 'All Products'
    for (const cat of shopCategories) {
      if (cat.id === activeCategory) return cat.title
      const sub = cat.subcategories.find((s) => s.id === activeCategory)
      if (sub) return sub.title
    }
    return 'Products'
  }

  return (
    <div>
      <div className="bg-gradient-to-br from-pine-900 via-pine-600 to-pine-500 py-12 md:py-16">
        <div className="container-max px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-8 h-8 text-harvest-400" />
            <h1 className="display-serif text-3xl md:text-4xl text-white">Our Shop</h1>
          </div>
          <p className="text-white/80 max-w-xl">Browse our full catalog of farm-fresh products</p>

          <div className="relative mt-6 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full text-sm bg-white outline-none focus:ring-2 focus:ring-harvest-400"
            />
          </div>
        </div>
      </div>

      <div className="container-max px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <ShopSidebar activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-pine-900">{getCategoryTitle()}</h2>
              <span className="text-sm text-stone-400">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl border border-stone-100">
                <EmptyState
                  icon={Package}
                  message="No products found"
                  action={<p className="text-sm text-stone-400">Try a different search or category</p>}
                />
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filtered.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
import { useState } from 'react'
import { ChevronDown, ChevronRight, SlidersHorizontal } from 'lucide-react'
import { shopCategories } from '../data/shop'

export default function ShopSidebar({ activeCategory, onCategoryChange }) {
  const [expanded, setExpanded] = useState(shopCategories.map((c) => c.id))
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleExpand = (id) => {
    setExpanded((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const sidebarContent = (
    <div>
      <h3 className="font-bold text-lg text-farm-green-dark mb-4">Categories</h3>
      <ul className="space-y-1">
        <li>
          <button
            onClick={() => onCategoryChange(null)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeCategory === null
                ? 'bg-farm-green text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            All Products
          </button>
        </li>
        {shopCategories.map((cat) => {
          const isExpanded = expanded.includes(cat.id)
          const isActive = activeCategory === cat.id
          return (
            <li key={cat.id}>
              <button
                onClick={() => {
                  toggleExpand(cat.id)
                  onCategoryChange(cat.id)
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-farm-green text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>
                  {cat.image && (
                    <img src={cat.image} alt="" className="w-4 h-4 rounded object-cover inline mr-2 align-[-3px]" />
                  )}
                  {cat.title}
                </span>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
              {isExpanded && (
                <ul className="ml-4 mt-1 space-y-0.5 border-l-2 border-gray-100">
                  {cat.subcategories.map((sub) => (
                    <li key={sub.id}>
                      <button
                        onClick={() => onCategoryChange(sub.id)}
                        className={`w-full text-left pl-4 pr-3 py-1.5 rounded-r-lg text-sm transition-colors ${
                          activeCategory === sub.id
                            ? 'bg-farm-green/10 text-farm-green font-semibold'
                            : 'text-gray-500 hover:text-farm-green hover:bg-gray-50'
                        }`}
                      >
                        {sub.image && (
                          <img src={sub.image} alt="" className="w-3.5 h-3.5 rounded object-cover inline mr-1.5 align-[-2px]" />
                        )}
                        {sub.title}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="lg:hidden flex items-center gap-2 text-sm font-medium text-farm-green bg-farm-green/10 px-4 py-2 rounded-full mb-4"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Categories
      </button>

      <aside className="hidden lg:block w-64 shrink-0">{sidebarContent}</aside>

      {mobileOpen && (
        <div className="lg:hidden mb-6 bg-white rounded-xl border border-gray-100 p-4">
          {sidebarContent}
        </div>
      )}
    </>
  )
}

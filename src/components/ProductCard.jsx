import { Link } from 'react-router-dom'
import { Star, ShoppingCart, CheckCircle } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '../store/cartStore'
import { productImage } from '../lib/productImages'

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const stars = Math.floor(product.rating)
  const hasHalf = product.rating - stars >= 0.5

  return (
    <Link
      to={`/shop/product/${product.slug}`}
      className="group block bg-white rounded-2xl border border-stone-100 overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-200"
    >
      <div className="relative aspect-square bg-linear-to-br from-stone-50 to-stone-100">
        <img
          src={productImage(product)}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-agri-700 text-xs font-bold px-2.5 py-1 rounded-full border border-stone-200/60 shadow-sm">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
            Out of Stock
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1.5 mb-1">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < stars
                    ? 'fill-amber-400 text-amber-400'
                    : i === stars && hasHalf
                    ? 'fill-amber-400/50 text-amber-400'
                    : 'text-stone-200'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-stone-400 font-medium">({product.reviews})</span>
        </div>

        <h3 className="font-bold text-stone-800 group-hover:text-agri-700 transition-colors leading-snug">
          {product.name}
        </h3>

        {product.unit && (
          <p className="text-xs text-stone-400 mt-1">{product.unit}</p>
        )}

        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-stone-800">
              {product.price}
            </span>
            {product.oldPrice && (
              <span className="ml-1.5 text-sm text-stone-400 line-through">
                {product.oldPrice}
              </span>
            )}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              addItem(product, 1)
              setAdded(true)
              setTimeout(() => setAdded(false), 1500)
            }}
            disabled={!product.inStock}
            className={`btn-sm font-semibold transition-all duration-200 ${
              product.inStock
                ? added
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'btn-primary'
                : 'bg-stone-100 text-stone-400 cursor-not-allowed'
            }`}
          >
            {added ? <CheckCircle className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            {added ? 'Added' : 'Add'}
          </button>
        </div>
      </div>
    </Link>
  )
}

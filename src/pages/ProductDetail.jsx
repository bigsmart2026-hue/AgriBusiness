import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ChevronLeft, Heart, Share2, Minus, Plus, ShoppingCart, Zap, Shield, Truck, RotateCcw, Check, X, Star, CheckCircle, Flower2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { getProductBySlug, getCategoryBySubcategory } from '../data/shop'
import { useCartStore } from '../store/cartStore'
import { productImage } from '../lib/productImages'

const units = ['Bird', 'Kg', 'Crate', 'Bag', 'Piece', 'Fingerling']
const colorMap = {
  '#e8f5e9': 'bg-green-100', '#c8e6c9': 'bg-green-200', '#a5d6a7': 'bg-green-300', '#81c784': 'bg-green-400',
  '#fce4ec': 'bg-pink-100', '#f8bbd0': 'bg-pink-200', '#f48fb1': 'bg-pink-300', '#f06292': 'bg-pink-400',
  '#fff3e0': 'bg-orange-100', '#ffe0b2': 'bg-orange-200', '#ffcc80': 'bg-orange-300', '#ffb74d': 'bg-orange-400',
  '#fffde7': 'bg-yellow-50', '#fff9c4': 'bg-yellow-100', '#fff59d': 'bg-yellow-200', '#fff176': 'bg-yellow-300',
  '#e3f2fd': 'bg-blue-100', '#bbdefb': 'bg-blue-200', '#90caf9': 'bg-blue-300', '#64b5f6': 'bg-blue-400',
  '#efebe9': 'bg-brown-50', '#d7ccc8': 'bg-brown-100', '#bcaaa4': 'bg-brown-200',
  '#e8eaf6': 'bg-indigo-100', '#c5cae9': 'bg-indigo-200', '#9fa8da': 'bg-indigo-300', '#7986cb': 'bg-indigo-400',
  '#e0f2f1': 'bg-teal-100', '#b2dfdb': 'bg-teal-200', '#80cbc4': 'bg-teal-300', '#4db6ac': 'bg-teal-400',
  '#fafafa': 'bg-gray-50', '#f5f5f5': 'bg-gray-100', '#eeeeee': 'bg-gray-200', '#e0e0e0': 'bg-gray-300',
  '#f3e5f5': 'bg-purple-100', '#e1bee7': 'bg-purple-200', '#ce93d8': 'bg-purple-300', '#ba68c8': 'bg-purple-400',
  '#fff8e1': 'bg-amber-50', '#ffecb3': 'bg-amber-100', '#ffe082': 'bg-amber-200', '#ffd54f': 'bg-amber-300',
  '#ffebee': 'bg-red-100', '#ffcdd2': 'bg-red-200', '#ef9a9a': 'bg-red-300', '#e57373': 'bg-red-400',
  '#f9fbe7': 'bg-lime-50', '#f0f4c3': 'bg-lime-100', '#e6ee9c': 'bg-lime-200', '#dce775': 'bg-lime-300',
}

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const product = getProductBySlug(slug)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)

  if (!product) {
    return (
      <div className="container-max px-4 py-24 text-center">
        <X className="w-12 h-12 text-gray-300 mx-auto" />
        <h1 className="mt-4 text-2xl font-bold text-gray-800">Product not found</h1>
        <p className="mt-2 text-gray-500">The product you are looking for does not exist.</p>
        <Link to="/shop" className="inline-block mt-6 text-farm-green font-semibold hover:underline">
          &larr; Back to Shop
        </Link>
      </div>
    )
  }

  const cat = getCategoryBySubcategory(product.subcategoryId)
  const stars = Math.floor(product.rating)
  const hasHalf = product.rating - stars >= 0.5
  const images = product.images.length
    ? product.images
    : ['#e8f5e9', '#c8e6c9', '#a5d6a7', '#81c784']

  return (
    <div>
      <div className="container-max px-4 sm:px-6 lg:px-8 py-6">
        <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
          <Link to="/" className="hover:text-farm-green">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-farm-green">Shop</Link>
          {cat && (
            <>
              <span>/</span>
              <Link to={`/shop?cat=${cat.id}`} className="hover:text-farm-green">{cat.title}</Link>
            </>
          )}
          <span>/</span>
          <span className="text-gray-600 font-medium truncate">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div
              className={`aspect-square rounded-2xl flex items-center justify-center relative overflow-hidden ${colorMap[images[selectedImage]] || 'bg-gray-100'}`}
            >
              <img
                src={productImage(product)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 bg-farm-gold text-farm-green-dark text-sm font-bold px-3 py-1.5 rounded-full">
                  {product.badge}
                </span>
              )}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button className="w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Heart className="w-4 h-4 text-gray-600" />
                </button>
                <button className="w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors">
                  <Share2 className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            {images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
                {images.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`shrink-0 w-20 h-20 rounded-xl overflow-hidden transition-all ${
                      colorMap[color] || 'bg-gray-100'
                    } ${i === selectedImage ? 'ring-2 ring-farm-green ring-offset-2' : 'opacity-70 hover:opacity-100'}`}
                  >
                    <img
                      src={productImage(product)}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              {cat && (
                <Link to={`/shop`} className="inline-flex items-center gap-1.5 text-xs font-medium text-farm-green bg-farm-green/10 px-3 py-1 rounded-full hover:bg-farm-green/20 transition-colors">
                  <img
                    src={productImage(product)}
                    alt=""
                    className="w-4 h-4 rounded object-cover"
                  />
                  {cat.title}
                </Link>
              )}
              {product.isLiveStock && (
                <span className="text-xs font-medium text-farm-orange bg-farm-orange/10 px-3 py-1 rounded-full">
                  Live Animal
                </span>
              )}
            </div>

            <h1 className="display-serif text-2xl md:text-3xl text-gray-800">{product.name}</h1>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < stars ? 'fill-farm-gold text-farm-gold' : i === stars && hasHalf ? 'fill-farm-gold/50 text-farm-gold' : 'text-gray-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-400">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-farm-green-dark">{product.price}</span>
              {product.oldPrice && (
                <span className="text-lg text-gray-400 line-through">{product.oldPrice}</span>
              )}
              <span className="text-sm text-gray-400">/ {product.unit}</span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              {product.isAvailable && product.stockQuantity > 0 ? (
                <span className="flex items-center gap-1.5 text-sm text-green-600 font-medium">
                  <Check className="w-4 h-4" /> In Stock
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-sm text-red-500 font-medium">
                  <X className="w-4 h-4" /> Out of Stock
                </span>
              )}
              <span className="text-sm text-gray-400">
                ({product.stockQuantity > 0 ? `${product.stockQuantity} available` : 'Currently unavailable'})
              </span>
            </div>

            <div className="mt-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Unit</label>
              <div className="flex flex-wrap gap-2">
                {units.map((u) => (
                  <button
                    key={u}
                    disabled
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      u === product.unit
                        ? 'border-farm-green bg-farm-green/10 text-farm-green'
                        : 'border-gray-200 text-gray-400 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label className="text-sm font-medium text-gray-700 mb-2 block">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-14 text-center font-semibold text-gray-800">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors text-gray-600"
                    disabled={quantity >= product.stockQuantity}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-sm text-gray-400">
                  {product.minimumStock} min order
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                disabled={!product.isAvailable || product.stockQuantity < 1}
                onClick={() => {
                  addItem(product, quantity)
                  setAdded(true)
                  setTimeout(() => setAdded(false), 2000)
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base transition-colors ${
                  product.isAvailable && product.stockQuantity > 0
                    ? added
                      ? 'bg-green-600 text-white'
                      : 'bg-farm-green text-white hover:bg-farm-green-light'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {added ? <CheckCircle className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                {added ? 'Added!' : 'Add to Cart'}
              </button>
              <button
                disabled={!product.isAvailable || product.stockQuantity < 1}
                onClick={() => {
                  addItem(product, quantity)
                  navigate('/cart')
                }}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-base transition-colors ${
                  product.isAvailable && product.stockQuantity > 0
                    ? 'bg-farm-gold text-farm-green-dark hover:bg-farm-orange'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Zap className="w-5 h-5" /> Buy Now
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs text-gray-500">
              <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50">
                <Truck className="w-4 h-4 text-farm-green" />
                Free delivery on orders above ₦10,000
              </div>
              <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50">
                <Shield className="w-4 h-4 text-farm-green" />
                Farm-fresh quality guaranteed
              </div>
              <div className="flex flex-col items-center gap-1 p-3 rounded-lg bg-gray-50">
                <RotateCcw className="w-4 h-4 text-farm-green" />
                24-hour return policy
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12">
          <div className="flex border-b border-gray-200">
            {[
              { id: 'description', label: 'Description' },
              { id: 'details', label: 'Product Details' },
              { id: 'farmInfo', label: 'Farm Information' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-farm-green text-farm-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {activeTab === 'description' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="prose max-w-none"
              >
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </motion.div>
            )}

            {activeTab === 'details' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {product.details && product.details.length > 0 ? (
                  <ul className="space-y-3">
                    {product.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <Check className="w-5 h-5 text-farm-green shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-400">No additional details available.</p>
                )}
              </motion.div>
            )}

            {activeTab === 'farmInfo' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="bg-farm-cream rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-farm-green shadow-sm">
                      <Flower2 className="w-5 h-5" />
                    </span>
                    <h3 className="font-bold text-farm-green-dark text-lg">From Our Farm to Your Table</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{product.farmInfo}</p>
                  <div className="mt-4 grid sm:grid-cols-3 gap-3">
                    <div className="bg-white rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400">Ethically Raised</p>
                      <p className="text-sm font-semibold text-farm-green-dark">Humanely treated</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400">No Hormones</p>
                      <p className="text-sm font-semibold text-farm-green-dark">100% natural</p>
                    </div>
                    <div className="bg-white rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400">Freshness</p>
                      <p className="text-sm font-semibold text-farm-green-dark">Farm to doorstep</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between pt-8 border-t border-gray-100">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-farm-green transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
          <Link
            to="/shop"
            className="text-sm text-farm-green font-semibold hover:underline"
          >
            Browse All Products &rarr;
          </Link>
        </div>
      </div>
    </div>
  )
}

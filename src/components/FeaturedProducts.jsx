import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { featuredProducts } from '../data/home'
import { motion } from 'framer-motion'
import Reveal from './Reveal'

export default function FeaturedProducts() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-max">
        <Reveal className="flex items-end justify-between mb-10">
          <div>
            <span className="section-kicker">Fresh This Week</span>
            <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-3 text-pine-900">
              Featured Products
            </h2>
            <p className="mt-2 text-stone-600">Our most popular farm-fresh items</p>
          </div>
          <Link
            to="/shop"
            className="hidden sm:inline-flex items-center gap-1 text-agri-600 font-semibold hover:text-agri-700 transition-colors"
          >
            View All <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group card-hover overflow-hidden"
            >
              <div className="relative aspect-[4/3] bg-pine-100/60">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-harvest-400 text-harvest-ink text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="display-serif text-lg text-pine-900 group-hover:text-agri-700 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-harvest-400 text-harvest-400" />
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-pine-900">{product.price}</span>
                  <button className="flex items-center gap-1.5 bg-harvest-400 hover:bg-harvest-300 text-harvest-ink text-sm font-semibold px-4 py-2 rounded-full shadow-sm transition-all duration-200 active:scale-95">
                    <ShoppingCart className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/shop" className="text-agri-600 font-semibold hover:underline">
            View All Products &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}

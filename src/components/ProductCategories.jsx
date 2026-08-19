import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories } from '../data/home'
import Reveal from './Reveal'

export default function ProductCategories() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <Reveal className="text-center mb-12">
          <span className="section-kicker justify-center">From Our Farm</span>
          <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-4 text-pine-900">
            Product Categories
          </h2>
          <p className="mt-3 text-stone-600 max-w-xl mx-auto">
            Explore our wide range of farm-fresh products
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 80}>
              <Link
                to={cat.href}
                className="group card-hover block p-7"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  className="w-16 h-16 rounded-2xl object-cover shadow-sm"
                />
                <h3 className="display-serif mt-4 text-lg text-pine-900 group-hover:text-agri-700 transition-colors">
                  {cat.title}
                </h3>
                <p className="mt-1 text-sm text-stone-500">{cat.description}</p>
                <span className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-agri-600 group-hover:text-harvest-600 transition-colors">
                  Browse <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
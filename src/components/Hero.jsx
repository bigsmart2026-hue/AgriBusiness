import { Link } from 'react-router-dom'
import { ArrowRight, Play, Leaf } from 'lucide-react'
import { hero } from '../data/home'
import { motion } from 'framer-motion'

const heroStats = [
  { value: '10+', label: 'Years on the land' },
  { value: '5,000+', label: 'Animals raised' },
  { value: '98%', label: 'Customers who return' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-pine-900">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1589922583749-6b8473a85048?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-pine-950/90 via-pine-900/70 to-pine-900/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-pine-950/80 via-transparent to-pine-950/30" />
      <div className="absolute inset-0 bg-noise-dark opacity-40 mix-blend-overlay" />

      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0, 0.12, 0.08, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-harvest-500/15 blur-3xl animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[25rem] h-[25rem] rounded-full bg-pine-400/20 blur-3xl" />
      </motion.div>

      <div className="container-max relative z-10 w-full px-4 sm:px-6 lg:px-8 py-28 md:py-36">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-cream-100/90 text-[11px] font-semibold uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-white/10 mb-8">
                <Leaf className="w-3.5 h-3.5 text-harvest-400" />
                Welcome to AgriBridge Hub
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="display-serif text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] text-cream-50 leading-[1.05]"
            >
              {hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-lg sm:text-xl text-cream-100/70 max-w-xl leading-relaxed font-light"
            >
              {hero.subtext}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to={hero.primaryBtn.href}
                className="group inline-flex items-center gap-2 bg-harvest-400 hover:bg-harvest-300 text-harvest-ink font-bold px-8 py-4 rounded-full shadow-glow active:scale-[0.97] transition-all duration-200"
              >
                {hero.primaryBtn.label}
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to={hero.secondaryBtn.href}
                className="inline-flex items-center gap-2 border border-white/20 text-cream-50 font-semibold px-8 py-4 rounded-full hover:bg-white/10 hover:border-white/35 transition-all duration-200 backdrop-blur-sm active:scale-[0.97]"
              >
                <Play className="w-4 h-4" />
                {hero.secondaryBtn.label}
              </Link>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 hidden md:block"
          >
            <div className="card-glass relative p-8 rounded-3xl rotate-2 hover:rotate-0 transition-transform duration-500 lg:-mr-8">
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-harvest-400/90 text-harvest-ink flex flex-col items-center justify-center shadow-xl rotate-6">
                <span className="text-lg font-extrabold leading-none">Farm</span>
                <span className="text-[11px] font-bold uppercase tracking-widest mt-0.5">Fresh</span>
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-harvest-700">
                Straight from the paddock
              </p>
              <p className="display-serif text-2xl mt-3 text-pine-900 leading-snug">
                No middlemen. No shortcuts. Just the land doing what it does best.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-pine-900/10 pt-6">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <p className="display-serif text-3xl text-harvest-600">{s.value}</p>
                    <p className="mt-1 text-[11px] font-medium text-pine-700/70 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
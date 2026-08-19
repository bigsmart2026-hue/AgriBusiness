import { Send, Sprout } from 'lucide-react'
import { newsletter } from '../data/home'
import Reveal from './Reveal'

export default function Newsletter() {
  return (
    <section className="section-padding bg-pine-600 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise-dark opacity-30 mix-blend-overlay pointer-events-none" />
      <div className="container-max relative">
        <Reveal className="max-w-2xl mx-auto text-center">
          <Sprout className="w-10 h-10 text-harvest-400 mx-auto" />
          <h2 className="mt-4 text-3xl md:text-4xl text-cream-50">{newsletter.title}</h2>
          <p className="mt-3 text-cream-100/70 font-light">{newsletter.description}</p>

          <form
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 rounded-full text-sm outline-none focus:ring-2 focus:ring-harvest-400 bg-cream-50 text-pine-900"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-harvest-400 hover:bg-harvest-300 text-harvest-ink font-bold px-6 py-3 rounded-full transition-colors active:scale-[0.97]"
            >
              Subscribe <Send className="w-4 h-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

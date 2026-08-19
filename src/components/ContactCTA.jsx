import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { contactCTA } from '../data/home'
import Reveal from './Reveal'

export default function ContactCTA() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <Reveal className="text-center bg-cream-50 rounded-3xl p-8 md:p-14 border border-stone-900/5 shadow-lg shadow-stone-900/5 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-harvest-200/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-pine-100/60 blur-3xl" />
          <div className="relative">
            <MessageCircle className="w-12 h-12 text-pine-600 mx-auto" />
            <h2 className="display-serif mt-5 text-3xl md:text-4xl text-pine-900">
              {contactCTA.title}
            </h2>
            <p className="mt-3 text-stone-600 max-w-lg mx-auto">{contactCTA.description}</p>
            <Link
              to={contactCTA.btnHref}
              className="inline-flex items-center gap-2 mt-7 bg-harvest-400 hover:bg-harvest-300 text-harvest-ink font-bold px-8 py-3.5 rounded-full shadow-glow transition-all duration-200 active:scale-[0.97]"
            >
              {contactCTA.btnLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
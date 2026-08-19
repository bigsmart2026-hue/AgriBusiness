import { Star, Quote } from 'lucide-react'
import { testimonials } from '../data/home'
import Reveal from './Reveal'

export default function Testimonials() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <span className="section-kicker justify-center">Word of Mouth</span>
          <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-4 text-pine-900">
            What Our Customers Say
          </h2>
          <p className="mt-3 text-stone-600 max-w-xl mx-auto">
            Hear from the people who trust our farm
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.id} delay={i * 90} className="card-hover p-6 relative">
              <Quote className="absolute top-5 right-5 w-8 h-8 text-harvest-500/20" />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${j < t.rating ? 'fill-harvest-400 text-harvest-400' : 'text-stone-200'}`}
                  />
                ))}
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-stone-900/5">
                <p className="text-sm font-bold text-pine-900">{t.name}</p>
                <p className="text-xs text-stone-400">{t.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { aboutFarm } from '../data/home'
import Reveal from './Reveal'

export default function AboutFarm() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal className="relative">
            <div className="hairline-frame aspect-[4/3] bg-pine-100/60 overflow-hidden">
              <img
                src={aboutFarm.image}
                alt={aboutFarm.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:flex w-28 h-28 rounded-2xl bg-harvest-400 text-harvest-ink flex-col items-center justify-center shadow-lg shadow-harvest-700/30 -rotate-3">
              <span className="display-serif text-3xl font-bold">10+</span>
              <span className="text-xs font-bold uppercase tracking-widest">Years</span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="section-kicker">Our Story</span>
            <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-4 text-pine-900">
              {aboutFarm.title}
            </h2>
            {aboutFarm.paragraphs.map((p, i) => (
              <p key={i} className="mt-4 text-stone-600 leading-relaxed">
                {p}
              </p>
            ))}
            <Link
              to="/about"
              className="inline-flex items-center gap-2 mt-7 bg-harvest-400 hover:bg-harvest-300 text-harvest-ink font-bold px-7 py-3 rounded-full shadow-glow transition-all duration-200 active:scale-[0.97]"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
import { howItWorks } from '../data/home'
import Reveal from './Reveal'

export default function HowItWorks() {
  return (
    <section className="section-padding bg-cream-50">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <span className="section-kicker justify-center">From Farm to Doorstep</span>
          <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-4 text-pine-900">
            How It Works
          </h2>
          <p className="mt-3 text-stone-600 max-w-xl mx-auto">
            Getting fresh farm products is easy
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-px bg-pine-500/15" />

          {howItWorks.map((item, i) => (
            <Reveal key={item.step} delay={i * 90} className="relative text-center">
              <div className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-full bg-pine-700 text-cream-50 display-serif text-xl shadow-lg shadow-pine-900/25">
                {item.step}
              </div>
              <h3 className="display-serif mt-5 text-lg text-pine-900">{item.title}</h3>
              <p className="mt-2 text-sm text-stone-500">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
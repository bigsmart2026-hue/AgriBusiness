import { whyChooseUs } from '../data/home'
import { Shield, Heart, Truck, Headphones } from 'lucide-react'
import Reveal from './Reveal'

const icons = [Shield, Heart, Truck, Headphones]

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <span className="section-kicker justify-center">The AgriBridge Standard</span>
          <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-4 text-pine-900">
            Why Choose Us
          </h2>
          <p className="mt-3 text-stone-600 max-w-xl mx-auto">
            We are committed to quality, ethics, and your satisfaction
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i]
            return (
              <Reveal key={item.title} delay={i * 90} className="card-hover p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-pine-100 text-pine-700 mb-5">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="display-serif text-lg text-pine-900">{item.title}</h3>
                <p className="mt-2 text-sm text-stone-500 leading-relaxed">{item.description}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

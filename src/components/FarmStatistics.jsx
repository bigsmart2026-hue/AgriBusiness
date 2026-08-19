import { statistics } from '../data/home'
import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'

function CountUp({ end, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const counted = useRef(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted.current) {
          counted.current = true
          const duration = 2000
          const steps = 30
          const increment = parseInt(end.replace(/[^0-9]/g, '')) / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= parseInt(end.replace(/[^0-9]/g, ''))) {
              setCount(parseInt(end.replace(/[^0-9]/g, '')))
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [end])

  return (
    <span ref={ref} className="display-serif text-4xl md:text-5xl text-harvest-400">
      {count}
      {suffix}
    </span>
  )
}

export default function FarmStatistics() {
  return (
    <section className="section-padding bg-mesh-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-noise-dark opacity-40 mix-blend-overlay pointer-events-none" />
      <div className="container-max relative">
        <Reveal className="text-center mb-12">
          <span className="section-kicker justify-center text-harvest-400">By the Numbers</span>
          <h2 className="display-serif text-3xl md:text-4xl text-cream-50 mt-4">
            The Farm in Numbers
          </h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {statistics.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90}>
              <CountUp end={stat.value} suffix="+" />
              <p className="mt-2 text-cream-50/75 font-medium tracking-wide">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
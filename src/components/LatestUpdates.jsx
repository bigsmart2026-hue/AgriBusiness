import { Link } from 'react-router-dom'
import { Calendar, ArrowRight } from 'lucide-react'
import { latestUpdates } from '../data/home'
import Reveal from './Reveal'

export default function LatestUpdates() {
  return (
    <section className="section-padding bg-mesh-warm">
      <div className="container-max">
        <Reveal className="flex items-end justify-between mb-10">
          <div>
            <span className="section-kicker">From the Farm Diary</span>
            <h2 className="display-serif text-3xl md:text-4xl lg:text-[2.75rem] mt-3 text-pine-900">
              Latest Farm Updates
            </h2>
            <p className="mt-2 text-stone-600">News, events, and stories from the farm</p>
          </div>
          <Link
            to="/blog"
            className="hidden sm:inline-flex items-center gap-1 text-agri-600 font-semibold hover:text-agri-700 transition-colors"
          >
            View All <span aria-hidden="true">&rarr;</span>
          </Link>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestUpdates.map((post, i) => (
            <Reveal key={post.id} delay={i * 90}>
              <article className="group card-hover overflow-hidden">
                <div className="aspect-[16/9] bg-pine-100/60 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-2">
                    <Calendar className="w-3.5 h-3.5" /> {post.date}
                  </div>
                  <h3 className="display-serif text-lg text-pine-900 group-hover:text-agri-700 transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-500 leading-relaxed">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-flex items-center gap-1 mt-3 text-sm font-semibold text-agri-600 hover:text-harvest-600 transition-colors"
                  >
                    Read More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/blog" className="text-agri-600 font-semibold hover:underline">
            View All Updates &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}

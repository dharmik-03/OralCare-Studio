import { Star, Quote } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { testimonials } from '../data/testimonials'

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5 text-accent-500">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-current" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <>
      <Seo
        title="Patient Reviews"
        description="What patients say about their experience at OralCare Studio, Ahmedabad — honest reviews about comfort, care and results."
      />
      <PageHeader
        eyebrow="Patient Reviews"
        title="Words from our patients"
        subtitle="We do not script these. They come from people who sat in our chair."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.04}>
                <figure className="card card-hover p-6 h-full flex flex-col">
                  <Quote className="w-7 h-7 text-accent-200 mb-4" />
                  <blockquote className="text-[15px] text-slate-600 leading-relaxed flex-1">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center font-semibold text-sm shrink-0">
                      {t.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-primary-900">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.treatment}</p>
                    </div>
                    <div className="ml-auto">
                      <Stars />
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
import { Images } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { cases } from '../data/results'

export default function Results() {
  return (
    <>
      <Seo
        title="Treatment Results | OralCare Studio"
        description="Explore representative dental treatment results from OralCare Studio."
      />

      <PageHeader
        title="Treatment Results"
        subtitle="Explore representative examples of our dental treatments."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.05}>
                <article className="card card-hover h-full overflow-hidden">

                  {/* Single Image */}
                  <div className="relative overflow-hidden bg-slate-50">
                    <Img
                      src={c.image}
                      alt={c.title}
                      className="w-full aspect-[4/3] object-cover block"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-accent-600 bg-accent-50 px-2.5 py-1 rounded-md mb-2">
                      {c.category}
                    </span>

                    <h2 className="font-display text-lg font-semibold text-primary-900 mb-2">
                      {c.title}
                    </h2>

                    <p className="text-sm text-slate-500 leading-relaxed">
                      {c.summary}
                    </p>

                    <p className="mt-4 text-xs text-slate-400 flex items-center gap-1.5">
                      <Images className="w-3.5 h-3.5" />
                      {c.note}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 rounded-2xl bg-primary-900 text-white p-6 md:p-8 text-center">
              <h2 className="text-xl md:text-2xl font-bold mb-2">
                Have a question about treatment results?
              </h2>

              <p className="text-primary-200 max-w-xl mx-auto mb-6">
                Every case is different. Come in for a consultation and we
                will be honest with you about what is realistic for your smile.
              </p>

              <a href="#/" className="btn btn-teal">
                Book a consultation
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
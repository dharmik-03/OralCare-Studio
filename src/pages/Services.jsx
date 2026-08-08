import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { services } from '../data/services'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Our Services"
        description="Explore the full range of treatments at OralCare Studio — general dentistry, implants, whitening, root canals, braces, aligners, cosmetic and pediatric dentistry."
      />
      <PageHeader
        eyebrow="Our Services"
        title="Treatments for every smile"
        subtitle="From routine check-ups to full smile makeovers — gentle, modern and clearly explained."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.04}>
                <Link to={`/services/${s.slug}`} className="card card-hover p-6 h-full flex flex-col group">
                  <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                    <s.icon className="w-5.5 h-5.5" />
                  </div>
                  <h2 className="font-display font-semibold text-primary-900 text-[17px] mb-2">
                    {s.name}
                  </h2>
                  <p className="text-sm text-slate-500 leading-relaxed mb-5 flex-1">{s.short}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-600">
                    View treatment
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
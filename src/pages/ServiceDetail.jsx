import { useParams, Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronRight } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import { services, getService } from '../data/services'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)

  if (!service) {
    return (
      <section className="page-bg">
        <div className="container-x py-24 text-center">
          <h1 className="section-title mb-4">Treatment not found</h1>
          <p className="text-slate-500 mb-6">This treatment page seems to have moved.</p>
          <Link to="/services" className="btn btn-primary">
            View all services
          </Link>
        </div>
      </section>
    )
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <Seo
        title={service.name}
        description={`${service.name} at OralCare Studio, Ahmedabad — ${service.short}`}
      />

      {/* header */}
      <section className="page-bg-alt border-b border-slate-100">
        <div className="container-x py-12 md:py-16">
          <Reveal>
            <nav className="flex items-center gap-1.5 text-sm muted mb-4 flex-wrap">
              <Link to="/" className="hover:text-accent-600">Home</Link>
              <ChevronRight className="w-4 h-4" />
              <Link to="/services" className="hover:text-accent-600">Services</Link>
              <ChevronRight className="w-4 h-4" />
              <span className="font-medium text-slate-700">{service.name}</span>
            </nav>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-accent-50 text-accent-600 flex items-center justify-center mb-5">
                  <service.icon className="w-6 h-6" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">
                  {service.name}
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
                  {service.short}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-7">
                  <Link to="/appointment" className="btn btn-primary">
                    Book an Appointment
                  </Link>
                  <a href="tel:+917940000000" className="btn btn-outline">
                    Call Now
                  </a>
                </div>
              </div>
              <Img
                src={service.image}
                alt={service.name}
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* body */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="max-w-3xl mx-auto space-y-10">
            <Reveal>
              <div>
                <h2 className="text-2xl font-bold text-primary-900 mb-3">What is {service.name}?</h2>
                <p className="text-slate-600 leading-relaxed">{service.description || service.what}</p>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-bold text-primary-900 mb-3">Who needs it?</h2>
                <p className="text-slate-600 leading-relaxed">{service.who}</p>
              </div>
            </Reveal>

            <Reveal>
              <div className="card p-6 md:p-8">
                <h2 className="text-xl font-bold text-primary-900 mb-5">What to expect</h2>
                <ol className="space-y-4">
                  {service.process.map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span className="w-8 h-8 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center font-semibold text-sm shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-slate-700 pt-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal>
              <div>
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {service.benefits.map((b) => (
                    <div key={b} className="flex gap-3 items-start rounded-xl border border-slate-200 p-4">
                      <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-sm text-slate-700 pt-0.5">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {service.faqs?.length > 0 && (
              <Reveal>
                <div>
                  <h2 className="text-2xl font-bold text-primary-900 mb-4">
                    Frequently asked questions
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((f, i) => (
                      <div key={i} className="card p-5">
                        <h3 className="font-semibold text-primary-900 mb-1.5">{f.q}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* related */}
      <section className="page-bg-alt">
        <div className="container-x py-16">
          <Reveal>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-primary-900">
                Related treatments
              </h2>
              <Link to="/services" className="btn btn-outline text-sm">
                All services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link to={`/services/${s.slug}`} className="card card-hover p-6 h-full block group">
                  <div className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-semibold text-primary-900 mb-1.5">{s.name}</h3>
                  <p className="text-sm text-slate-500">{s.short}</p>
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
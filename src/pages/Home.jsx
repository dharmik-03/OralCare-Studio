import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, CalendarCheck, ShieldCheck, HeartHandshake, BadgeCheck, Clock, Sparkles } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import AppointmentForm from '../components/AppointmentForm'
import { featuredServices } from '../data/services'
import { doctor } from '../data/doctor'
import { clinic } from '../data/clinic'

const whyUs = [
  {
    icon: BadgeCheck,
    title: 'Experienced dentist',
    text: 'Dr. Aarav Mehta (BDS, MDS) brings over a decade of focused clinical experience.',
  },
  {
    icon: HeartHandshake,
    title: 'Comfortable care',
    text: 'Gentle techniques and clear explanations so you always feel at ease.',
  },
  {
    icon: ShieldCheck,
    title: 'Modern standards',
    text: 'Digital X-rays, 3D imaging and strict sterilisation at every visit.',
  },
  {
    icon: Clock,
    title: 'Convenient timing',
    text: 'Open Monday to Saturday from 10 AM to 8 PM, with emergency support.',
  },
]

export default function Home() {
  useEffect(() => {
    // nothing heavy on mount
  }, [])

  return (
    <>
      <Seo
        title="Modern Dental Clinic in Ahmedabad"
        description="OralCare Studio is a modern dental clinic in Bodakdev, Ahmedabad led by Dr. Aarav Mehta (BDS, MDS). Implants, whitening, braces, aligners & more. Book an appointment."
      />

      {/* ─── Hero ─── */}
      <section className="page-bg-alt border-b border-slate-100">
        <div className="container-x py-14 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Reveal>
                <p className="section-label mb-3">
                  <Sparkles className="w-4 h-4" />
                  {clinic.tagline}
                </p>
                <h1 className="text-4xl md:text-5xl font-bold text-primary-900 leading-tight mb-5">
                  Healthy smiles.
                  <br />
                  Confident you.
                </h1>
                <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-lg">
                  Modern dental care focused on your comfort, oral health and long-term
                  smile — delivered with a personal touch in Bodakdev, Ahmedabad.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/appointment" className="btn btn-primary">
                    <CalendarCheck className="w-4.5 h-4.5" />
                    Book an Appointment
                  </Link>
                  <Link to="/services" className="btn btn-outline">
                    View Services
                    <ArrowRight className="w-4.5 h-4.5" />
                  </Link>
                </div>
                <div className="flex items-center gap-6 mt-8 text-sm text-slate-500">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center font-bold text-accent-700 text-xs">AM</span>
                    <span>
                      <strong className="text-primary-900 block leading-tight">{doctor.name}</strong>
                      <span>{doctor.degrees}</span>
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="relative">
                <Img
                  src="https://i.pinimg.com/1200x/11/57/21/11572193e93c00ff885a5ebe79470edc.jpg"
                  alt="Dental check-up at OralCare Studio"
                  className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-6 -left-2 md:left-6 bg-white rounded-xl shadow-lg px-5 py-4 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-primary-900 text-sm">5,000+ happy patients</p>
                    <p className="text-xs text-slate-500">and growing every year</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* trust indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14 md:mt-16">
            {[
              { value: '10+', label: 'Years experience' },
              { value: '5,000+', label: 'Happy patients' },
              { value: '12+', label: 'Treatments' },
              { value: '4.9★', label: 'Patient rating' },
            ].map((s) => (
              <div key={s.label} className="card card-hover p-4 md:p-5 text-center">
                <p className="text-2xl md:text-3xl font-bold text-primary-900">{s.value}</p>
                <p className="text-sm text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured services ─── */}
      <section className="page-bg-alt">
        <div className="container-x py-16 md:py-20">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="section-label mb-3">Our Services</p>
                <h2 className="section-title">Gentle, modern dental care</h2>
              </div>
              <Link to="/services" className="btn btn-outline text-sm self-start">
                All treatments
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.05}>
                <Link to={`/services/${s.slug}`} className="block card card-hover h-full p-6 group">
                  <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4 group-hover:bg-accent-600 group-hover:text-white transition-colors">
                    <s.icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-display font-semibold text-primary-900 mb-1.5">{s.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{s.short}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-accent-600">
                    View treatment
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why choose us ─── */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className="section-label mb-3">Why choose us</p>
              <h2 className="section-title mb-5">A clinic built around the patient</h2>
              <p className="section-subtitle mb-8">
                We keep things simple and honest. Watch what your teeth actually need,
                explain your options in plain language and let you decide — never pushing
                treatments you don't need.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyUs.map((item) => (
                  <div key={item.title} className="flex gap-3.5">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-900 text-[15px]">{item.title}</h3>
                      <p className="text-sm text-slate-500 mt-0.5">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="card overflow-hidden">
                <Img
                  src={doctor.image}
                  alt={`${doctor.name}, ${doctor.degrees}`}
                  className="w-full aspect-[3/2] object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-primary-900">{doctor.name}</h3>
                  <p className="text-sm text-accent-600 font-medium mb-3">{doctor.degrees}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    Cosmetic & implant dentist with a gentle, honest approach to dental care.
                  </p>
                  <Link to="/doctor" className="btn btn-teal text-sm">
                    Meet the doctor
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── Appointment CTA ─── */}
      <section className="page-bg-alt">
        <div className="container-x py-16 md:py-20">
          <CtaBand />
        </div>
      </section>

      {/* ─── Appointment form (home) ─── */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12">
            <Reveal>
              <p className="section-label mb-3">Book Appointment</p>
              <h2 className="section-title mb-3">Request an appointment</h2>
              <p className="section-subtitle mb-8">
                Fill in your details and we'll contact you within a few working hours to
                confirm. No waiting lists, no pressured decisions.
              </p>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0"><CalendarCheck className="w-3.5 h-3.5" /></span>
                  Convenient slots Monday to Saturday, 10 AM – 8 PM
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0"><HeartHandshake className="w-3.5 h-3.5" /></span>
                  New and returning patients welcome
                </li>
                <li className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0"><Phone className="w-3.5 h-3.5" /></span>
                  Prefer to talk? Call us on{' '}
                  <a href={clinic.phoneHref} className="font-medium text-accent-600">{clinic.phoneRaw}</a>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <AppointmentForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
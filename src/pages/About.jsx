import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, HeartHandshake, Sparkles, Search, Users, Check } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { doctor } from '../data/doctor'

const approach = [
  {
    icon: HeartHandshake,
    title: 'Patient comfort first',
    text: 'Long appointments, easy chairs and a calm team — so dentistry never feels rushed or frightening.',
  },
  {
    icon: Sparkles,
    title: 'Modern, gentle dentistry',
    text: 'Digital X-rays, 3D imaging and soft-tissue laser work keep treatment fast, precise and comfortable.',
  },
  {
    icon: Search,
    title: 'Transparent treatment plans',
    text: 'You see the diagnosis, the options and the costs before we start. No hidden steps, no pressured upsells.',
  },
  {
    icon: Users,
    title: 'Personalised to you',
    text: 'Every smile is different. Plans are tailored around your goals, your budget and your comfort.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict hygiene & safety',
    text: 'Hospital-grade sterilisation, sealed instrument packs and disposable materials for every single patient.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="Learn about OralCare Studio in Bodakdev, Ahmedabad — a modern dental clinic built around patient comfort, honest care and modern dentistry."
      />
      <PageHeader
        eyebrow="About Us"
        title="About OralCare Studio"
        subtitle="A modern, friendly dental clinic in Ahmedabad built around one idea — that dental care should be gentle, honest and personal."
      />

      {/* story */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className="section-label mb-3">Our Story</p>
              <h2 className="section-title mb-5">Care you can trust, from the first visit</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  OralCare Studio started with a simple idea: bring reliable, modern
                  dentistry to Ahmedabad offices the personal care of a family clinic.
                  Today, we treat thousands of patients from across the city — from first
                  check-ups to full smile makeovers.
                </p>
                <p>
                  We invested in digital X-rays, intraoral scanners and 3D imaging not
                  because they are impressive, but because they make your treatment more
                  precise, more comfortable and faster. And we pair that technology with
                  something no machine can replace: listening carefully and explaining
                  everything plainly.
                </p>
                <p>
                  Whether you are here for a routine clean or a complex implant case, you
                  should always know exactly what is happening, why it is recommended and
                  what it will cost — before anything begins.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80"
                alt="Modern treatment room at OralCare"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-lg"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* approach */}
      <section className="page-bg-alt">
        <div className="container-x py-16 md:py-20">
          <Reveal>
            <div className="text-center mb-12 max-w-2xl mx-auto">
              <p className="section-label justify-center mb-3">Our Approach</p>
              <h2 className="section-title mb-4">What makes us different</h2>
              <p className="section-subtitle mx-auto">
                Five principles guide every appointment at OralCare Clinic.
              </p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {approach.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="card card-hover p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                    <item.icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="font-display font-semibold text-primary-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
            {/* fill last grid cell with doctor link */}
            <Reveal delay={0.25}>
              <div className="card p-6 h-full bg-primary-900 text-white flex flex-col justify-center">
                <h3 className="font-display font-semibold text-xl mb-2">{doctor.name}</h3>
                <p className="text-primary-200 text-sm mb-5 leading-relaxed">
                  Caring for your smile with honesty and precision. {doctor.degrees}.
                </p>
                <Link to="/doctor" className="btn btn-teal text-sm self-start">
                  Meet the doctor
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* philosophy */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className="section-label mb-3">Clinic Philosophy</p>
              <h2 className="section-title mb-5">Dentistry without the pressure</h2>
              <p className="section-subtitle mb-8">
                You should never feel sold to at a dental clinic. Our philosophy is simple:
                diagnose honestly, explain clearly, treat gently and let you choose.
              </p>
              <ul className="space-y-3">
                {[
                  'We only recommend treatments that are genuinely needed',
                  'Costs are always explained before we begin',
                  'Extra work exists away from appointment time to respect your day',
                  'If you are in pain, we make time for you — even on Sundays',
                ].map((line) => (
                  <li key={line} className="flex gap-3 text-slate-600">
                    <span className="w-6 h-6 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[15px]">{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card p-6 md:p-8">
                <blockquote className="text-lg text-primary-900 font-medium leading-relaxed">
                  "We treat every patient the way we would want a family member treated —
                  with honesty, gentleness and respect."
                </blockquote>
                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-100">
                  <Img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-primary-900">{doctor.name}</p>
                    <p className="text-sm text-slate-500">{doctor.degrees}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
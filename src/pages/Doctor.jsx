import { Link } from 'react-router-dom'
import { GraduationCap, Award, CheckCircle2, CalendarCheck, Phone } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { doctor } from '../data/doctor'
import { clinic } from '../data/clinic'

export default function DoctorPage() {
  return (
    <>
      <Seo
        title="Our Doctor"
        description="Meet Dr. Aarav Mehta (BDS, MDS) — cosmetic & implant dentist at OralCare Studio, Ahmedabad with over 10 years of experience."
      />
      <PageHeader
        eyebrow="Our Doctor"
        title="Dr. Aarav Mehta"
        subtitle="BDS, MDS — Cosmetic & Implant Dentist. Over a decade of gentle, honest dental care."
      />

      {/* profile */}
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-5 gap-12">
            <Reveal className="lg:col-span-2">
              <div className="card overflow-hidden lg:sticky lg:top-24">
                <Img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full aspect-[3/3.4] object-cover object-top"
                />
                <div className="p-6">
                  <h2 className="font-display text-xl font-semibold text-primary-900">{doctor.name}</h2>
                  <p className="text-accent-600 font-medium text-sm mb-4">{doctor.degrees}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center mb-5">
                    {doctor.experience.map((e) => (
                      <div key={e.label} className="rounded-xl bg-slate-50 p-3">
                        <p className="font-bold text-primary-900">{e.value}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">{e.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/appointment" className="btn btn-primary text-sm !py-2.5">
                      <CalendarCheck className="w-4 h-4" /> Book
                    </Link>
                    <a href={clinic.phoneHref} className="btn btn-outline text-sm !py-2.5">
                      <Phone className="w-4 h-4" /> Call
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-3 space-y-10">
              <Reveal>
                <div>
                  <h2 className="text-2xl font-bold text-primary-900 mb-4">Professional introduction</h2>
                  {doctor.intro.map((p) => (
                    <p key={p} className="text-slate-600 leading-relaxed mb-4">{p}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h3 className="text-xl font-bold text-primary-900 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-accent-600" />
                    Qualifications
                  </h3>
                  <div className="space-y-3">
                    {doctor.qualifications.map((q) => (
                      <div key={q.degree} className="card p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-primary-900">{q.degree}</p>
                          <p className="text-sm text-slate-500">{q.detail}</p>
                        </div>
                        <Award className="w-5 h-5 text-accent-500 shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div>
                  <h3 className="text-xl font-bold text-primary-900 mb-4">Areas of expertise</h3>
                  <div className="flex flex-wrap gap-2.5">
                    {doctor.expertise.map((e) => (
                      <span key={e} className="inline-flex items-center gap-1.5 rounded-full bg-accent-50 text-accent-700 px-4 py-2 text-sm font-medium">
                        <CheckCircle2 className="w-4 h-4" />
                        {e}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8">
                  <h3 className="text-xl font-bold text-primary-900 mb-3">Treatment philosophy</h3>
                  <p className="text-slate-600 leading-relaxed italic">{doctor.philosophy}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
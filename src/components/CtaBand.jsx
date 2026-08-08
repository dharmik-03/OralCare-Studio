import { Link } from 'react-router-dom'
import { CalendarCheck } from 'lucide-react'
import Reveal from './Reveal'
import { clinic } from '../data/clinic'

export default function CtaBand() {
  return (
    <section className="page-bg">
      <div className="container-x py-16 md:py-20">
        <Reveal>
          <div className="rounded-2xl bg-primary-900 px-6 py-12 md:px-12 md:py-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Ready for a healthier smile?
            </h2>
            <p className="text-primary-200 max-w-xl mx-auto mb-8 text-[15px] leading-relaxed">
              Book an appointment with {clinic.doctor.name} today. We will listen, explain
              and plan your care clearly — with no pressure.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/appointment" className="btn btn-teal w-full sm:w-auto">
                <CalendarCheck className="w-4.5 h-4.5" />
                Book an Appointment
              </Link>
              <a href={clinic.phoneHref} className="btn btn-light w-full sm:w-auto">
                Call {clinic.phoneRaw}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
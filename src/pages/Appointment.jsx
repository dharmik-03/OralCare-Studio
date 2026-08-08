import { Link } from 'react-router-dom'
import { CalendarCheck, PhoneCall, Clock } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import AppointmentForm from '../components/AppointmentForm'
import { clinic } from '../data/clinic'

export default function Appointment() {
  return (
    <>
      <Seo
        title="Book an Appointment"
        description="Book your dental appointment at OralCare Studio in Bodakdev, Ahmedabad. We respond within one working day."
      />
      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* left info panel */}
            <Reveal className="lg:col-span-2">
              <div className="rounded-2xl bg-primary-900 text-white p-7 md:p-8 lg:sticky lg:top-24">
                <span className="inline-flex items-center gap-1.5 w-11 h-11 rounded-xl bg-white/10 mb-5">
                  <CalendarCheck className="w-5 h-5 m-auto" />
                </span>
                <h1 className="text-2xl md:text-3xl font-bold mb-4">
                  Book an appointment
                </h1>
                <p className="text-primary-200 leading-relaxed mb-7">
                  Fill in the form and our team will confirm your slot on call within one
                  working day. Need something sooner? Call the clinic directly.
                </p>

                <div className="space-y-4">
                  <a
                    href={clinic.phoneHref}
                    className="btn btn-teal w-full justify-center"
                  >
                    <PhoneCall className="w-4 h-4" /> Call {clinic.phone}
                  </a>
                  <a
                    href="https://wa.me/917940000000"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-light w-full justify-center"
                  >
                    WhatsApp us
                  </a>
                </div>

                <div className="mt-7 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2 text-white/90 mb-3">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium text-sm">Clinic hours</span>
                  </div>
                  {clinic.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm py-1">
                      <span className="text-primary-200">{h.day}</span>
                      <span className="text-white font-medium">{h.time}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-7 text-xs text-primary-300 leading-relaxed">
                  Have a question first? Read our{" "}
                  <Link to="/faq" className="underline hover:text-white">
                    FAQs
                  </Link>{" "}
                  or call and we will answer honestly before you book anything.
                </p>
              </div>
            </Reveal>

            {/* form */}
            <Reveal className="lg:col-span-3" delay={0.08}>
              <AppointmentForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
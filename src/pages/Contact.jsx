import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import { useState } from 'react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import { clinic } from '../data/clinic'
import { InstagramIcon, FacebookIcon, LinkedinIcon } from '../components/SocialIcons'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Please enter your name'
    if (!form.email.trim()) e.email = 'Please enter your email'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'That email does not look right'
    if (!form.message.trim()) e.message = 'Please write a short message'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) setSent(true)
  }

  const field = (key) => ({
    value: form[key],
    onChange: (ev) => setForm({ ...form, [key]: ev.target.value }),
  })

  const inputClass = (key) =>
    `w-full rounded-xl border px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors focus:ring-2 focus:ring-accent-300 ${
      errors[key] ? 'border-red-400 bg-red-50/40' : 'border-slate-200 bg-white'
    }`

  return (
    <>
      <Seo
        title="Contact Us"
        description="Contact OralCare Studio in Bodakdev, Ahmedabad — call, WhatsApp, email or visit for an appointment."
      />
      <PageHeader
        eyebrow="Contact Us"
        title="Talk to us"
        subtitle="For appointments, questions or a second opinion — we are easy to reach."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* info */}
            <Reveal className="lg:col-span-2">
              <div className="space-y-4">
                <div className="card p-6 flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-primary-900 mb-1">Address</h2>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {clinic.address.line1}, {clinic.address.line2}, {clinic.address.line3}
                    </p>
                  </div>
                </div>

                <div className="card p-6 flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-primary-900 mb-1">Phone</h2>
                    <a href={clinic.phoneHref} className="text-sm text-accent-600 font-medium hover:underline">
                      {clinic.phone}
                    </a>
                  </div>
                </div>

                <div className="card p-6 flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-primary-900 mb-1">Email</h2>
                    <a href={clinic.emailHref} className="text-sm text-accent-600 font-medium hover:underline">
                      {clinic.email}
                    </a>
                  </div>
                </div>

                <div className="card p-6 flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div className="flex-1">
                    <h2 className="font-semibold text-primary-900 mb-2">Hours</h2>
                    {clinic.hours.map((h) => (
                      <div key={h.day} className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-500">{h.day}</span>
                        <span className="font-medium text-slate-700">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6">
                  <h2 className="font-semibold text-primary-900 mb-3">Follow us</h2>
                  <div className="flex gap-3">
                    <a href={clinic.social.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-50 hover:bg-accent-600 hover:text-white text-slate-500 flex items-center justify-center transition-colors">
                      <InstagramIcon className="w-4.5 h-4.5" />
                    </a>
                    <a href={clinic.social.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-50 hover:bg-accent-600 hover:text-white text-slate-500 flex items-center justify-center transition-colors">
                      <FacebookIcon className="w-4.5 h-4.5" />
                    </a>
                    <a href={clinic.social.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-50 hover:bg-accent-600 hover:text-white text-slate-500 flex items-center justify-center transition-colors">
                      <LinkedinIcon className="w-4.5 h-4.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* form */}
            <Reveal className="lg:col-span-3" delay={0.08}>
              <div className="card p-6 md:p-8">
                {sent ? (
                  <div className="py-16 text-center">
                    <div className="w-14 h-14 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mx-auto mb-4">
                      <Send className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-bold text-primary-900 mb-2">Message received</h2>
                    <p className="text-slate-500 max-w-sm mx-auto">
                      Thanks {form.name.split(' ')[0]} — we will reply on {form.email} within one working day.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="text-xl font-bold text-primary-900 mb-6">Send us a message</h2>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-primary-900 mb-1.5">Full name</label>
                        <input type="text" placeholder="Your name" className={inputClass('name')} {...field('name')} />
                        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-primary-900 mb-1.5">Email</label>
                        <input type="email" placeholder="you@email.com" className={inputClass('email')} {...field('email')} />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-primary-900 mb-1.5">Phone (optional)</label>
                      <input type="tel" placeholder="+91 ..." className={inputClass('phone')} {...field('phone')} />
                    </div>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-primary-900 mb-1.5">Message</label>
                      <textarea
                        rows="4"
                        placeholder="How can we help?"
                        className={inputClass('message')}
                        {...field('message')}
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                    </div>
                    <button type="submit" className="btn btn-primary w-full">
                      Send message
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* map */}
      <section className="page-bg-alt">
        <div className="container-x py-12">
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[16/6] min-h-[300px]">
              <iframe
                title="OralCare Studio location"
                src={clinic.mapsEmbed}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
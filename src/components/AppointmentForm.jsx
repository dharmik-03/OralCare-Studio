import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Phone, Mail, Calendar, Clock, Stethoscope, MessageSquare,
  CheckCircle2, ArrowRight, Loader2,
} from 'lucide-react'
import { clinic, treatmentOptions } from '../data/clinic'

const initialForm = { name: '', phone: '', email: '', date: '', time: '', treatment: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your full name'
  else if (form.name.trim().length < 3) errors.name = 'Name looks too short'

  if (!form.phone.trim()) errors.phone = 'Please enter your phone number'
  else if (!/^[6-9]\d{9}$/.test(form.phone.replace(/[\s-]/g, '')))
    errors.phone = 'Enter a valid 10-digit mobile number'

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Enter a valid email address'

  if (!form.date) errors.date = 'Please choose a preferred date'
  if (!form.time) errors.time = 'Please choose a preferred time'
  if (!form.treatment) errors.treatment = 'Please select a treatment'

  return errors
}

const inputClass = (hasError) =>
  `w-full pl-10 pr-4 py-2.5 rounded-lg border text-[15px] bg-white text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-500/30 ${
    hasError ? 'border-red-400' : 'border-slate-300 focus:border-accent-500'
  }`

function Field({ icon: Icon, label, error, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <Icon className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        {children}
      </div>
      {error && <p className="text-xs text-red-600 mt-1.5">{error}</p>}
    </div>
  )
}

export default function AppointmentForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.values(errs).some(Boolean)) return

    setSubmitting(true)
    // demo submission — no backend required
    setTimeout(() => {
      setSubmitting(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8 md:p-10 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-8 h-8 text-accent-600" />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-primary-900 mb-2">
            Request received!
          </h3>
          <p className="text-slate-600 mb-7 max-w-md mx-auto">
            Thank you, {form.name.split(' ')[0]}. Our team will contact you shortly on{' '}
            {form.phone} to confirm your appointment.
          </p>
          <button
            onClick={() => {
              setForm(initialForm)
              setSubmitted(false)
            }}
            className="btn btn-outline text-sm"
          >
            Book another appointment
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onSubmit={handleSubmit}
          className="card p-6 md:p-8 space-y-5"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field icon={User} label="Full Name *" error={errors.name}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className={inputClass(errors.name)}
                autoComplete="name"
              />
            </Field>

            <Field icon={Phone} label="Phone Number *" error={errors.phone}>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className={inputClass(errors.phone)}
                autoComplete="tel"
                inputMode="numeric"
              />
            </Field>

            <Field icon={Mail} label="Email" error={errors.email}>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass(errors.email)}
                autoComplete="email"
              />
            </Field>

            <Field icon={Stethoscope} label="Treatment *" error={errors.treatment}>
              <select
                name="treatment"
                value={form.treatment}
                onChange={handleChange}
                className={`${inputClass(false)} bg-white`}
              >
                <option value="">Select a treatment</option>
                {treatmentOptions.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </Field>

            <Field icon={Calendar} label="Preferred Date *" error={errors.date}>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass(errors.date)}
              />
            </Field>

            <Field icon={Clock} label="Preferred Time *" error={errors.time}>
              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                className={inputClass(errors.time)}
              />
            </Field>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Message
            </label>
            <div className="relative">
              <MessageSquare className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-3.5 pointer-events-none" />
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us briefly about your concern (optional)"
                className="w-full pl-11 pr-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-500/30 transition-colors resize-none"
              />
            </div>
          </div>

          <button type="submit" disabled={submitting} className="btn btn-primary w-full py-3.5">
            {submitting ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                Book Appointment
                <ArrowRight className="w-4.5 h-4.5" />
              </>
            )}
          </button>

          <p className="text-xs text-center text-slate-400">
            We'll confirm your visit by phone or WhatsApp. For emergencies call{' '}
            <a href={clinic.emergencyPhoneHref} className="text-accent-600 font-medium">
              {clinic.emergencyPhone}
            </a>
            .
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
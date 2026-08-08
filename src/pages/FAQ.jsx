import { useState } from 'react'
import { ChevronDown, MessageCircle, PhoneCall } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { faqs } from '../data/faqs'

function FaqItem({ faq }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`card overflow-hidden ${open ? 'ring-1 ring-accent-200' : ''}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <h3 className="font-semibold text-primary-900">{faq.q}</h3>
        <span
          className={`w-8 h-8 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        >
          <ChevronDown className="w-4 h-4" />
        </span>
      </button>
      {open && (
        <div className="px-5 pb-5">
          <p className="text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
            {faq.a}
          </p>
        </div>
      )}
    </div>
  )
}

export default function FAQ() {
  const [visible, setVisible] = useState(6)

  return (
    <>
      <Seo
        title="FAQs"
        description="Common questions about dental treatment, costs, pain, insurance and visits to OralCare Studio, Ahmedabad."
      />
      <PageHeader
        eyebrow="FAQs"
        title="Questions, answered"
        subtitle="The things patients usually ask us before their first appointment."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20 max-w-3xl">
          <div className="space-y-3">
            {faqs.slice(0, visible).map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.02}>
                <FaqItem faq={faq} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-8 flex justify-center">
              {visible < faqs.length ? (
                <button
                  onClick={() => setVisible(faqs.length)}
                  className="btn btn-outline"
                >
                  Show all questions
                </button>
              ) : (
                <p className="text-sm text-slate-400">That is all of them.</p>
              )}
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-10 rounded-2xl bg-primary-900 text-white p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div>
                <h2 className="text-lg font-bold mb-1">Still have a question?</h2>
                <p className="text-primary-200 text-sm">
                  Quick and honest answers — just ask.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+917940000000" className="btn btn-teal">
                  <PhoneCall className="w-4 h-4" /> Call us
                </a>
                <a href="https://wa.me/917940000000" target="_blank" rel="noreferrer" className="btn btn-outline btn-light">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use"
        description="Terms of use for the OralCare Studio website."
      />
      <section className="page-bg">
        <div className="container-x py-16 md:py-20 max-w-3xl">
          <Link to="/" className="text-accent-600 font-medium hover:underline mb-6 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold text-primary-900 mb-2">Terms of Use</h1>
          <p className="text-sm text-slate-400 mb-8">Last updated: August 2026</p>

          <div className="space-y-9 text-slate-600 text-[15px] leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">1. About this website</h2>
              <p>
                OralCare Studio provides this website for general information about our
                dental practice, treatments and contact details. It does not constitute
                medical advice.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">2. Medical information disclaimer</h2>
              <p>
                The content on this site, including blog articles and treatment descriptions,
                is for general information only. It is not a substitute for an examination or
                advice from a qualified dentist. Personal results vary — before-and-after
                imagery is representative, not a guarantee.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">3. Appointments</h2>
              <p>
                Requesting an appointment through the website books a preliminary slot only.
                Slots are confirmed by our team by phone or WhatsApp. Please arrive 10
                minutes early for your first visit.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">4. Intellectual property</h2>
              <p>
                All text, photography and design on this site are owned by OralCare Studio
                unless stated otherwise. You may not republish or use them without written
                permission.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">5. Contact</h2>
              <p>
                Questions about these terms? Write to{" "}
                <a href="mailto:care@oralcarestudio.com" className="text-accent-600 hover:underline">
                  care@oralcarestudio.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
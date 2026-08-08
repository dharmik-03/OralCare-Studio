import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function PrivacyPolicy() {
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="How OralCare Studio collects, uses and protects your personal information."
      />
      <section className="page-bg">
        <div className="container-x py-16 md:py-20 max-w-3xl">
          <Link to="/" className="text-sm text-accent-600 font-medium hover:underline mb-6 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-3xl font-bold text-primary-900 mb-2">Privacy Policy</h1>
          <p className="text-sm text-slate-400 mb-10">Last updated: August 2026</p>

          <div className="space-y-9 text-slate-600 text-[15px] leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">1. Who we are</h2>
              <p>
                OralCare Studio ("we", "us", "our") operates at 3rd Floor, Aria Dental
                Plaza, Near Shilp Crossroads, Bodakdev, Ahmedabad, Gujarat 380054. We
                provide dental care services and this website.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">2. Information we collect</h2>
              <p>When you use the appointment or contact forms, we collect:</p>
              <ul className="list-disc pl-5 space-y-1 mt-3">
                <li>Your name</li>
                <li>Email address</li>
                <li>Phone number (if provided)</li>
                <li>Any message you choose to send</li>
              </ul>
              <p className="mt-3">
                When you visit the website, standard server logs (browser type, pages
                visited, time spent) are collected automatically. We do not use cookies
                for advertising or tracking.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">3. How we use your information</h2>
              <p>We use the details you share to:</p>
              <ul className="list-disc pl-6 mt-3 space-y-1.5">
                <li>Respond to your enquiry or booking request</li>
                <li>Confirm appointments by phone or WhatsApp</li>
                <li>Provide dental care you have requested</li>
              </ul>
              <p className="mt-3">
                We do not sell, rent or share your personal information with any third
                party for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">4. Data retention &amp; security</h2>
              <p>
                Enquiry details are kept only as long as needed to respond to you and are
                then deleted. Records required by medical regulations are held securely and
                in confidence, in line with Indian law.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">5. Your rights</h2>
              <p>
                You can ask us what personal data we hold about you, ask for a copy, or ask
                us to delete it by emailing{" "}
                <a href="mailto:care@oralcarestudio.com" className="text-accent-600 hover:underline">
                  care@oralcarestudio.com
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-primary-900 mb-2">6. Changes</h2>
              <p>
                We may update this policy from time to time. The latest version will always
                appear on this page.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  )
}
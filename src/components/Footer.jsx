import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin } from 'lucide-react'
import { clinic } from '../data/clinic'
import { services } from '../data/services'
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from './SocialIcons'

const quickNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Technology', to: '/technology' },
  { label: 'Our Doctor', to: '/doctor' },
  { label: 'Results', to: '/results' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Appointment', to: '/appointment' },
  { label: 'Contact', to: '/contact' },
]

const footerServices = services.slice(0, 6)

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100">
      <div className="container-x py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" className="w-5.5 h-5.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 6c-1.8-1.6-4.2-1.7-5.8-.5-1.9 1.4-2 3.8-1.3 5.7.8 2.1 2.4 3.6 3.9 5.1 1 1 1.6 1.3 1.9 2.6.1.5.3 1 .5 1 .2 0 .4-.5.5-1 .2-.9.3-1.4 1-2 .6-.5 1.3-.8 1.3-1.7 0-1.4-1.3-1.3-.7-2.3.3-.5.9-.3 1.6-.6.8-.4 1.9-.9 2.2-1.9.5-1.6-.6-3.8-2.8-3.5-.9.1-1.4.6-2 .6z" />
                </svg>
              </span>
              <div className="leading-tight">
                <p className="font-display font-bold text-white text-[17px]">OralCare Studio</p>
                <p className="text-[11px] text-primary-300">Modern Dentistry. Personal Care.</p>
              </div>
            </div>
            <p className="text-sm text-primary-200/80 leading-relaxed mb-5">
              A modern dental clinic in Bodakdev, Ahmedabad, focused on your comfort,
              oral health and long-term smile.
            </p>
            <div className="flex gap-2">
              <a href={clinic.social.facebook} aria-label="Facebook" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent-600 transition-colors"><FacebookIcon className="w-4 h-4" /></a>
              <a href={clinic.social.instagram} aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent-600 transition-colors"><InstagramIcon className="w-4 h-4" /></a>
              <a href={clinic.social.linkedin} aria-label="LinkedIn" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent-600 transition-colors"><LinkedinIcon className="w-4 h-4" /></a>
              <a href={clinic.social.youtube} aria-label="YouTube" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-accent-600 transition-colors"><YoutubeIcon className="w-4 h-4" /></a>
            </div>
          </div>

          {/* quick links */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2">
              {quickNav.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-primary-200/80 hover:text-white transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* services */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4">Services</h3>
            <ul className="space-y-2">
              {footerServices.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-sm text-primary-200/80 hover:text-white transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-sm text-accent-300 hover:text-white transition-colors font-medium">
                  View all treatments
                </Link>
              </li>
            </ul>
          </div>

          {/* contact */}
          <div>
            <h3 className="font-display font-semibold text-white text-sm mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-4.5 h-4.5 text-accent-400 shrink-0 mt-0.5" />
                <span className="text-primary-200/80">
                  {clinic.address.line1},
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.line3}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4.5 h-4.5 text-accent-400 shrink-0" />
                <a href={clinic.phoneHref} className="text-primary-200/80 hover:text-white transition-colors">
                  {clinic.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4.5 h-4.5 text-accent-400 shrink-0" />
                <a href={clinic.emailHref} className="text-primary-200/80 hover:text-white transition-colors">
                  {clinic.email}
                </a>
              </li>
              <li className="pt-1">
                <p className="text-sm font-medium text-white mb-1">Opening Hours</p>
                {clinic.hours.map((h) => (
                  <p key={h.day} className="text-primary-200/80 text-[13px]">
                    {h.day}: {h.time}
                  </p>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-300">
            © {new Date().getFullYear()} OralCare Studio. All rights reserved.
          </p>
          <nav className="flex items-center gap-5 text-xs text-primary-300">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
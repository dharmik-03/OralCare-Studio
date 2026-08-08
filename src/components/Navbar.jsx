import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, CalendarCheck, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { clinic } from '../data/clinic'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Technology', to: '/technology' },
  { label: 'Our Doctor', to: '/doctor' },
  { label: 'Results', to: '/results' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Blog', to: '/blog' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Contact', to: '/contact' },
]

const servicesDropdown = [
  { label: 'All Services', to: '/services' },
  { label: 'Dental Implants', to: '/services/dental-implants' },
  { label: 'Root Canal', to: '/services/root-canal' },
  { label: 'Teeth Whitening', to: '/services/teeth-whitening' },
  { label: 'Clear Aligners', to: '/services/clear-aligners' },
  { label: 'Braces & Orthodontics', to: '/services/braces-orthodontics' },
]

const DESKTOP_BP = 'min-[1200px]'

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0" aria-label="OralCare Studio home">
      <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary-900 flex items-center justify-center text-white shrink-0">
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 6c-1.8-1.6-4.2-1.7-5.8-.5-1.9 1.4-2 3.8-1.3 5.7.8 2.1 2.4 3.6 3.9 5.1 1 1 1.6 1.3 1.9 2.6.1.5.3 1 .5 1 .2 0 .4-.5.5-1 .2-.9.3-1.4 1-2 .6-.5 1.3-.8 1.3-1.7 0-1.4-1.3-1.3-.7-2.3.3-.5.9-.3 1.6-.6.8-.4 1.9-.9 2.2-1.9.5-1.6-.6-3.8-2.8-3.5-.9.1-1.4.6-2 .6z" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display font-bold text-primary-900 text-[15px] sm:text-[16px] leading-tight whitespace-nowrap">OralCare Studio</span>
        <span className="hidden md:block text-[10.5px] text-slate-500 tracking-wide mt-0.5 whitespace-nowrap">Modern Dentistry. Personal Care.</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const headerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menus on navigation
  useEffect(() => {
    setOpen(false)
    setServicesOpen(false)
    setMobileServicesOpen(false)
  }, [location.pathname])

  // close menu with Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // close menu when clicking outside the navbar
  useEffect(() => {
    const onClick = (e) => {
      if (open && headerRef.current && !headerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('touchstart', onClick, { passive: true })
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('touchstart', onClick)
    }
  }, [open])

  // lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full max-w-full bg-white transition-shadow ${
        scrolled ? 'shadow-md shadow-slate-900/5 border-b border-slate-200/60' : 'border-b border-slate-200/60'
      }`}
    >
      {/* top bar — unchanged */}
      <div className="hidden md:block bg-primary-950 text-primary-100 text-[13px]">
        <div className="container-x flex items-center justify-between py-1.5">
          <p className="font-medium">
            {clinic.hours[0].day}: {clinic.hours[0].time}
          </p>
          <div className="flex items-center gap-6">
            <a href={clinic.phoneHref} className="hover:text-white transition-colors inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" /> {clinic.phoneRaw}
            </a>
            <a href={clinic.emailHref} className="hover:text-white transition-colors">
              {clinic.email}
            </a>
          </div>
        </div>
      </div>

      {/* main bar */}
      <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-5 lg:px-6 flex items-center justify-between gap-2 sm:gap-3 h-[64px] sm:h-[68px]">
        <Logo />

        {/* desktop nav — >= 1200px */}
        <nav className={`hidden ${DESKTOP_BP}:flex items-center justify-center gap-0.5 min-w-0`} aria-label="Primary">
          {navItems.map((item) =>
            item.label === 'Services' ? (
              <div
                key={item.to}
                className="relative shrink-0"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={() => setServicesOpen(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false)
                }}
              >
                <NavLink
                  to="/services"
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 px-2.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isActive ? 'text-accent-600' : 'text-slate-700 hover:text-primary-800'
                    }`
                  }
                >
                  Services
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </NavLink>
                <AnimatePresence>
                  {servicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full pt-2"
                    >
                      <div className="w-56 rounded-xl card p-1.5 shadow-lg">
                        {servicesDropdown.map((s) => (
                          <Link
                            key={s.to}
                            to={s.to}
                            className="block px-3 py-2 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-accent-600 rounded-lg transition-colors"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `px-2.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-accent-600' : 'text-slate-700 hover:text-primary-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* actions — CTA is always present, compact below lg */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2.5 shrink-0">
          <Link
            to="/appointment"
            className="btn btn-primary !py-3 !px-3 sm:!px-4 lg:!px-5 text-sm whitespace-nowrap shrink-0"
            aria-label="Book Appointment"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" />
            <span className="hidden min-[360px]:inline">Book</span>
            <span className="hidden sm:inline"> Appointment</span>
          </Link>

          {/* hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`${DESKTOP_BP}:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer`}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* mobile / tablet menu — < 1200px */}
      <AnimatePresence>
        {open && (
          <motion.nav
            key="mobile-nav"
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className={`${DESKTOP_BP}:hidden overflow-hidden border-t border-slate-200/70 bg-white shadow-lg shadow-slate-900/5`}
            aria-label="Mobile navigation"
          >
            <div className="max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain">
              <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-5 py-4 space-y-0.5">
                {navItems.map((item) =>
                  item.label === 'Services' ? (
                    <div key={item.to}>
                      <div className="flex items-center rounded-lg hover:bg-slate-50">
                        <NavLink
                          to="/services"
                          onClick={closeMenu}
                          className={({ isActive }) =>
                            `flex-1 px-3 py-3 text-[15px] font-medium rounded-lg transition-colors ${
                              isActive ? 'text-accent-700' : 'text-slate-700'
                            }`
                          }
                        >
                          Services
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((v) => !v)}
                          aria-label={mobileServicesOpen ? 'Collapse services submenu' : 'Expand services submenu'}
                          aria-expanded={mobileServicesOpen}
                          className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-accent-600 transition-colors cursor-pointer shrink-0"
                        >
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      {/* collapsible services submenu */}
                      <div
                        className={`grid transition-all duration-200 ease-in-out ${
                          mobileServicesOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="py-1 pl-2 space-y-0.5">
                            {servicesDropdown.map((s) => (
                              <NavLink
                                key={s.to}
                                to={s.to}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                  `block px-3 py-2.5 text-[14px] rounded-lg transition-colors ${
                                    isActive
                                      ? 'bg-accent-50 text-accent-700 font-medium'
                                      : 'text-slate-600 hover:bg-slate-50 hover:text-accent-700'
                                  }`
                                }
                              >
                                {s.label}
                              </NavLink>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `block px-3 py-3 text-[15px] font-medium rounded-lg transition-colors ${
                          isActive ? 'bg-accent-50 text-accent-700' : 'text-slate-700 hover:bg-slate-50'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  )
                )}

                {/* quick actions */}
                <div className="pt-3 pb-1 grid grid-cols-1 gap-2">
                  <Link to="/appointment" onClick={closeMenu} className="btn btn-primary !py-3.5 text-sm w-full">
                    <CalendarCheck className="w-4 h-4" />
                    Book Appointment
                  </Link>
                  <a href={clinic.phoneHref} className="btn btn-outline !py-3 text-sm w-full">
                    <Phone className="w-4 h-4" /> Call Now
                  </a>
                </div>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
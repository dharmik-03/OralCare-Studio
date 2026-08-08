import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import Reveal from './Reveal'

export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="page-bg-alt border-b border-slate-200/60">
      <div className="container-x py-14 md:py-16">
        <Reveal>
          <p className="section-label mb-3">{eyebrow}</p>
          <h1 className="section-title mb-3">{title}</h1>
          {subtitle && <p className="section-subtitle max-w-2xl">{subtitle}</p>}
          <nav className="mt-5 flex items-center gap-1.5 text-sm muted">
            <Link to="/" className="hover:text-accent-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="font-medium text-slate-700">{title}</span>
          </nav>
        </Reveal>
      </div>
    </section>
  )
}
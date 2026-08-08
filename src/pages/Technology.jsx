import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { technologies } from '../data/technology'

export default function Technology() {
  return (
    <>
      <Seo
        title="Our Technology"
        description="Digital X-rays, intraoral scanners, 3D imaging, dental lasers, digital smile design and advanced sterilisation at OralCare Studio."
      />
      <PageHeader
        eyebrow="Our Technology"
        title="Modern dentistry, done properly"
        subtitle="We use modern tools where they genuinely improve your experience — never technology for its own sake."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05}>
                <div className="card card-hover p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-accent-50 text-accent-600 flex items-center justify-center mb-4">
                    <t.icon className="w-5.5 h-5.5" />
                  </div>
                  <h2 className="font-display font-semibold text-primary-900 mb-2">{t.name}</h2>
                  <p className="text-sm font-medium text-accent-600 mb-2">{t.short}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{t.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* sterilisation note */}
      <section className="page-bg-alt">
        <div className="container-x py-16 md:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <p className="section-label mb-3">Hygiene &amp; Safety</p>
              <h2 className="section-title mb-5">Cleanliness you can see</h2>
              <div className="space-y-3 text-slate-600">
                <p className="leading-relaxed">
                  Every instrument is cleaned, sealed and steam-sterilised in class-B
                  autoclaves before use. We use disposable materials wherever possible and
                  barrier films on everything you touch.
                </p>
                <p className="leading-relaxed">
                  You will see the sealed packs opened in front of you before any treatment
                  begins. That is not theatre — it is simply how we work every single day.
                </p>
              </div>
              <Link to="/appointment" className="btn btn-primary mt-7">
                Book your visit
              </Link>
            </Reveal>
            <Reveal delay={0.1}>
              <Img
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80"
                alt="Precise treatment at OralCare Studio"
                className="w-full aspect-[4/3] object-cover rounded-2xl shadow-md"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
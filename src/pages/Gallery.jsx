import { useState } from 'react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { galleryCategories, galleryItems } from '../data/gallery'

export default function Gallery() {
  const [active, setActive] = useState('All')

  const items = active === 'All'
    ? galleryItems
    : galleryItems.filter((i) => i.category === active)

  return (
    <>
      <Seo
        title="Gallery"
        description="A look inside OralCare Studio, Ahmedabad — our treatment rooms, equipment and the team behind your care."
      />
      <PageHeader
        eyebrow="Gallery"
        title="Inside OralCare Studio"
        subtitle="A calm, clean clinic you can see before you visit."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          <Reveal>
            <div className="flex flex-wrap gap-2.5 justify-center mb-10">
              {galleryCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors border ${
                    active === c
                      ? 'bg-primary-900 text-white border-primary-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-primary-900 hover:text-primary-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((item, i) => (
              <Reveal key={item.src + i} delay={i * 0.03}>
                <figure className="card card-hover overflow-hidden group">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <Img
                      src={item.src}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="p-4 flex items-center justify-between">
                    <p className="text-sm font-medium text-primary-900">{item.caption}</p>
                    <span className="text-[11px] text-slate-400">{item.category}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
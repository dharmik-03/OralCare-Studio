import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import PageHeader from '../components/PageHeader'
import CtaBand from '../components/CtaBand'
import { blogPosts } from '../data/blog'

function formatDate(d) {
  const date = new Date(d)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Blog() {
  const [featured, ...rest] = blogPosts

  return (
    <>
      <Seo
        title="Dental Blog"
        description="Practical dental advice from OralCare Studio — daily care, treatments, orthodontics, whitening and more."
      />
      <PageHeader
        eyebrow="From the Blog"
        title="Dental care, explained simply"
        subtitle="Practical advice from our team — no jargon, no scare tactics."
      />

      <section className="page-bg">
        <div className="container-x py-16 md:py-20">
          {/* featured post */}
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="card card-hover mb-12 grid lg:grid-cols-2 overflow-hidden group"
            >
              <div className="aspect-[16/9] lg:aspect-auto overflow-hidden bg-slate-100">
                <Img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <span className="inline-block w-fit text-[11px] font-semibold uppercase tracking-wider text-accent-600 bg-accent-50 px-2.5 py-1 rounded-md mb-3">
                  {featured.category} — Featured
                </span>
                <h2 className="font-display text-2xl font-bold text-primary-900 mb-3 group-hover:text-accent-700 transition-colors">
                  {featured.title}
                </h2>
                <p className="text-slate-500 leading-relaxed mb-5">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span>{formatDate(featured.date)}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {featured.readTime} read
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>

          {/* rest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
                <Link to={`/blog/${post.slug}`} className="card card-hover h-full block group overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <Img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-accent-600 bg-accent-50 px-2.5 py-1 rounded-md mb-3">
                      {post.category}
                    </span>
                    <h2 className="font-display font-semibold text-primary-900 mb-2 group-hover:text-accent-700 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span>{formatDate(post.date)}</span>
                      <span className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {post.readTime}
                        </span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
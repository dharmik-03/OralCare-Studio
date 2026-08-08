import { useParams, Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import Img from '../components/Img'
import CtaBand from '../components/CtaBand'
import { blogPosts, getPost } from '../data/blog'

function formatDate(d) {
  const date = new Date(d)
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function BlogDetail() {
  const { slug } = useParams()
  const post = getPost(slug)

  if (!post) {
    return (
      <section className="page-bg">
        <div className="container-x py-24 text-center">
          <h1 className="section-title mb-4">Article not found</h1>
          <Link to="/blog" className="btn btn-primary">
            Back to blog
          </Link>
        </div>
      </section>
    )
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        image={post.image}
      />

      <section className="page-bg-alt border-b border-slate-100">
        <div className="container-x py-12 md:py-16 max-w-3xl">
          <Reveal>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-accent-600 bg-accent-50 px-2.5 py-1 rounded-md mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-400">
              <span>
                Written by <span className="font-medium text-slate-600">Dr. Aarav Mehta</span>
              </span>
              <span>·</span>
              <span>{formatDate(post.date)}</span>
              <span>·</span>
              <span>{post.readTime} read</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-bg">
        <div className="container-x py-12 md:py-16 max-w-3xl">
          <Reveal>
            <Img
              src={post.image}
              alt={post.title}
              className="w-full aspect-[16/9] object-cover rounded-2xl shadow-md mb-10"
            />
          </Reveal>

          <Reveal>
            <article className="prose-custom text-slate-600 leading-relaxed space-y-4">
              {Array.isArray(post.content)
                ? post.content.map((c, i) => {
                    if (typeof c === 'string') return <p key={i}>{c}</p>
                    if (c.type === 'h2') return <h2 key={i}>{c.text}</h2>
                    if (c.type === 'list')
                      return (
                        <ul key={i} className="list-disc pl-5 space-y-1.5">
                          {c.items.map((item, j) => (
                            <li key={j}>{item}</li>
                          ))}
                        </ul>
                      )
                    return <p key={i}>{c.text}</p>
                  })
                : post.content}
            </article>
          </Reveal>

          <Reveal>
            <div className="mt-10 rounded-2xl bg-primary-900 text-white p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
<h2 className="text-lg font-bold">Questions about this topic?</h2>
                <p className="text-primary-200 text-sm">
                  Call us on 079-4000-0000 or book a check-up.
                </p>
              </div>
              <a href="#/" className="btn btn-teal shrink-0">Book an appointment</a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="page-bg-alt">
        <div className="container-x py-16">
          <h2 className="text-xl md:text-2xl font-bold text-primary-900 mb-8">More from the blog</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.05}>
                <Link to={`/blog/${r.slug}`} className="card card-hover h-full block group overflow-hidden">
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                    <Img
                      src={r.image}
                      alt={r.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-display font-semibold text-primary-900 leading-snug group-hover:text-accent-700 transition-colors">
                      {r.title}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">{formatDate(r.date)} · {r.readTime}</p>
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
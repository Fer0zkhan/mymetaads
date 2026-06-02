import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { NEWS, type ContentBlock } from '../data/news'
import { useEffect } from 'react'

const URL_REGEX = /(https?:\/\/[^\s<]+)/g

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function linkify(text: string) {
  const parts = text.split(URL_REGEX)
  return parts.map((part, i) => {
    if (URL_REGEX.test(part)) {
      return (
        <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          {part}
        </a>
      )
    }
    return <span key={i}>{part}</span>
  })
}

function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return block.level === 2 ? (
              <h2 key={i} className="text-2xl md:text-3xl font-bold text-primary mt-12 mb-4 tracking-tight">{block.text}</h2>
            ) : (
              <h3 key={i} className="text-xl md:text-2xl font-semibold text-primary mt-8 mb-3 tracking-tight">{block.text}</h3>
            )
          case 'paragraph':
            return (
              <p key={i} className="text-base md:text-lg text-secondary/80 leading-relaxed mb-6">
                {linkify(block.text)}
              </p>
            )
          case 'blockquote':
            return (
              <blockquote key={i} className="border-l-2 border-accent pl-6 my-8">
                <p className="text-lg md:text-xl text-secondary/70 italic leading-relaxed">{block.text}</p>
                {block.cite && (
                  <cite className="text-sm not-italic text-secondary/50 mt-3 block">— {block.cite}</cite>
                )}
              </blockquote>
            )
          case 'image':
            return (
              <figure key={i} className="my-10">
                <img src={block.src} alt={block.alt} loading="lazy" className="w-full rounded-2xl" />
                {block.caption && (
                  <figcaption className="text-sm text-secondary/50 text-center mt-3">{block.caption}</figcaption>
                )}
              </figure>
            )
          case 'list':
            if (block.ordered) {
              return (
                <ol key={i} className="list-decimal pl-6 mb-6 space-y-2 text-base md:text-lg text-secondary/80">
                  {block.items.map((item, j) => <li key={j}>{linkify(item)}</li>)}
                </ol>
              )
            }
            return (
              <ul key={i} className="list-disc pl-6 mb-6 space-y-2 text-base md:text-lg text-secondary/80">
                {block.items.map((item, j) => <li key={j}>{linkify(item)}</li>)}
              </ul>
            )
          default:
            return null
        }
      })}
    </>
  )
}

export function NewsDetail() {
  const { slug } = useParams<{ slug: string }>()
  const article = NEWS.find((a) => a.slug === slug)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!article) {
    return (
      <div className="relative min-h-screen bg-primary flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">Article Not Found</h1>
          <p className="text-secondary/70 mb-8">The article you're looking for doesn't exist.</p>
          <Link
            to="/news"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-white hover:bg-accent/90 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to News
          </Link>
        </div>
      </div>
    )
  }

  const related = NEWS
    .filter((a) => a.slug !== slug && a.category === article.category)
    .slice(0, 3)

  return (
    <div className="relative min-h-screen bg-primary">
      <div className="max-w-4xl mx-auto px-6 pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <Link
            to="/news"
            className="inline-flex items-center gap-2 text-sm text-secondary/60 hover:text-accent transition-colors duration-300 mb-8"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to News
          </Link>

          <div className="flex items-center gap-4 mb-4">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1.5 rounded-full">
              {article.category}
            </span>
            <span className="text-sm text-secondary/50">{formatDate(article.date)}</span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight mb-4">
            {article.title}
          </h1>

          <p className="text-lg md:text-xl text-secondary/70 mb-8 max-w-3xl">{article.excerpt}</p>

          <div className="flex items-center gap-3 mb-10 pb-8 border-b border-theme">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-sm font-semibold text-accent">
              {article.author.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div>
              <p className="text-sm font-medium text-primary">{article.author}</p>
              <p className="text-xs text-secondary/50">{article.category}</p>
            </div>
          </div>

          <div className="aspect-[2/1] overflow-hidden rounded-2xl mb-12">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <ContentRenderer blocks={article.content} />
        </motion.div>

        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-theme">
            <h2 className="text-2xl font-bold text-primary mb-8">
              More in <span className="text-accent">{article.category}</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  to={`/news/${r.slug}`}
                  className="group block glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-accent/5 transition-all duration-500"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={r.image}
                      alt={r.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {r.category}
                    </span>
                    <h3 className="text-sm font-semibold text-primary group-hover:text-accent transition-colors duration-300 mt-1 leading-snug">
                      {r.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

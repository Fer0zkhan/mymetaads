import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { NEWS } from '../data/news'

const CATEGORIES = ['All', 'Case Studies', 'Industry Insights', 'Product Updates', 'Meta News'] as const

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function NewsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('All')

  const filtered = useMemo(() => {
    return NEWS.filter((article) => {
      const matchesCategory = category === 'All' || article.category === category
      const matchesSearch = search === '' ||
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [category, search])

  return (
    <div className="relative min-h-screen bg-primary">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-primary tracking-tight mb-4">
            Latest <span className="text-gradient">News</span>
          </h1>
          <p className="text-lg text-secondary/80 max-w-2xl mb-12">
            Insights, case studies, and updates from the MyMetaAds team.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/50"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
            >
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-primary-light border border-theme text-primary placeholder:text-secondary/40 focus:outline-none focus:border-accent/50 transition-colors duration-300"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                category === cat
                  ? 'bg-accent text-white shadow-lg shadow-accent/25'
                  : 'bg-primary-light text-secondary/70 hover:text-primary hover:bg-primary-light/80 border border-theme'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <p className="text-secondary/60 text-lg">No articles found matching your criteria.</p>
            </motion.div>
          ) : (
            <motion.div
              key={category + search}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((article, i) => (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <Link
                    to={`/news/${article.slug}`}
                    className="group block glass rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-accent/5 transition-all duration-500"
                  >
                    <div className="aspect-[16/9] overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                          {article.category}
                        </span>
                        <span className="text-[11px] text-secondary/50">{formatDate(article.date)}</span>
                      </div>
                      <h2 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors duration-300 leading-snug mb-2">
                        {article.title}
                      </h2>
                      <p className="text-sm text-secondary/70 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

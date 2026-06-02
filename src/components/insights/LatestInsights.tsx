import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxText } from '../ui/ParallaxText'
import { SectionReveal } from '../ui/SectionReveal'
import { SectionDivider } from '../ui/SectionDivider'
import { NEWS } from '../../data/news'

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function LatestInsights() {
  const articles = [...NEWS]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3)

  return (
    <>
      <SectionReveal>
        <section className="relative py-24 md:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-primary/70 pointer-events-none" />
          <ParallaxText text="INSIGHTS" className="absolute top-0 left-0 w-full pointer-events-none" speed={0.1} />

          <div className="relative z-10 max-w-7xl mx-auto px-6">
            <SectionTitle
              label="Latest Insights"
              title="Latest from Our Blog"
              subtitle="Industry insights, case studies, and product updates from the MyMetaAds team."
            />

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              {articles.map((article, i) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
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
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
                          {article.category}
                        </span>
                        <span className="text-[10px] text-secondary/50">{formatDate(article.date)}</span>
                      </div>
                      <h3 className="text-base font-semibold text-primary group-hover:text-accent transition-colors duration-300 leading-snug mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-secondary/70 line-clamp-2">{article.excerpt}</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Link
                to="/news"
                className="inline-flex items-center gap-2 text-sm text-accent hover:text-blue-400 transition-colors"
              >
                View all articles
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </SectionReveal>
      <SectionDivider />
    </>
  )
}

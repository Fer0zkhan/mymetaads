import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { NAV_LINKS, SITE } from '../../utils/constants'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { useTheme } from '../../hooks/useTheme'
import { MagneticButton } from '../ui/MagneticButton'

export function Navbar() {
  const progress = useScrollProgress()
  const isScrolled = progress > 0.05
  const [mobileOpen, setMobileOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-primary/80 backdrop-blur-xl border-b border-theme'
          : 'bg-transparent'
      }`}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold text-primary tracking-tight">
          <span className="text-gradient">{SITE.name}</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === '/news' && location.pathname.startsWith('/news')
            if (link.href.startsWith('/')) {
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`text-sm transition-colors duration-300 ${
                    isActive ? 'text-accent font-medium' : 'text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              )
            }
            return (
              <a
                key={link.href}
                href={isHome ? link.href : `/${link.href}`}
                className="text-sm text-secondary hover:text-primary transition-colors duration-300"
              >
                {link.label}
              </a>
            )
          })}

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass glass-hover text-secondary hover:text-primary transition-all duration-300"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          <MagneticButton variant="primary" className="!px-6 !py-3 !text-xs">
            Book a Call
          </MagneticButton>
        </div>

        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full glass text-secondary hover:text-primary transition-all duration-300"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            )}
          </button>

          <button
            className="text-primary p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="md:hidden glass border-t border-theme"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => {
                const isActive = link.href === '/news' && location.pathname.startsWith('/news')
                if (link.href.startsWith('/')) {
                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`text-sm transition-colors py-2 ${
                        isActive ? 'text-accent font-medium' : 'text-secondary hover:text-primary'
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )
                }
                return (
                  <a
                    key={link.href}
                    href={isHome ? link.href : `/${link.href}`}
                    className="text-sm text-secondary hover:text-primary transition-colors py-2"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                )
              })}
              <MagneticButton variant="primary" className="!w-full justify-center">
                Book a Call
              </MagneticButton>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

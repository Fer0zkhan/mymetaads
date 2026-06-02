import { lazy, Suspense } from 'react'
import { HeroSection } from '../components/hero/HeroSection'
import { AboutSection } from '../components/about/AboutSection'
import { ScrollStorySection } from '../components/scroll-story/ScrollStorySection'
import { ProcessSection } from '../components/process/ProcessSection'
import { ResultsSection } from '../components/results/ResultsSection'
import { TestimonialsSection } from '../components/testimonials/TestimonialsSection'
import { ContactSection } from '../components/contact/ContactSection'
import { LatestInsights } from '../components/insights/LatestInsights'
import { useMediaQuery } from '../hooks/useMediaQuery'

const PersistentHeroBg = lazy(() => import('../components/hero/PersistentHeroBg'))

export function HomePage() {
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <>
      {!isMobile && (
        <Suspense fallback={null}>
          <PersistentHeroBg />
        </Suspense>
      )}
      <div className="relative z-[1]">
        <HeroSection />
        <AboutSection />
        <ScrollStorySection />
        <ProcessSection />
        <ResultsSection />
        <TestimonialsSection />
        <ContactSection />
        <LatestInsights />
      </div>
    </>
  )
}

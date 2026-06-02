import { lazy, Suspense } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { ScrollProgressBar } from './components/layout/ScrollProgressBar'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/hero/HeroSection'
import { AboutSection } from './components/about/AboutSection'
import { ScrollStorySection } from './components/scroll-story/ScrollStorySection'
import { ProcessSection } from './components/process/ProcessSection'
import { ResultsSection } from './components/results/ResultsSection'
import { TestimonialsSection } from './components/testimonials/TestimonialsSection'
import { ContactSection } from './components/contact/ContactSection'
import { Footer } from './components/layout/Footer'
import { ScratchGlowOverlay } from './components/effects/ScratchGlowOverlay'
import { useMediaQuery } from './hooks/useMediaQuery'

const PersistentHeroBg = lazy(() => import('./components/hero/PersistentHeroBg'))

function App() {
  const isMobile = useMediaQuery('(max-width: 768px)')

  return (
    <ThemeProvider>
      {!isMobile && (
        <Suspense fallback={null}>
          <PersistentHeroBg />
        </Suspense>
      )}
      <ScratchGlowOverlay />
      <ScrollProgressBar />
      <div className="relative min-h-screen z-[1] noise-bg">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <ScrollStorySection />
          <ProcessSection />
          <ResultsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App

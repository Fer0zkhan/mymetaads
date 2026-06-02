import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ScrollProgressBar } from './components/layout/ScrollProgressBar'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScratchGlowOverlay } from './components/effects/ScratchGlowOverlay'
import { HomePage } from './pages/HomePage'
import { NewsPage } from './pages/NewsPage'
import { NewsDetail } from './pages/NewsDetail'

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <ScratchGlowOverlay />
        <ScrollProgressBar />
        <div className="relative min-h-screen z-[1] noise-bg">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<NewsDetail />} />
          </Routes>
          <Footer />
        </div>
      </ThemeProvider>
    </BrowserRouter>
  )
}

export default App

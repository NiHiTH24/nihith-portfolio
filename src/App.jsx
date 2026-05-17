import {
  useEffect,
  useState,
} from 'react'

import { AnimatePresence } from 'framer-motion'

import Navbar from './components/Navbar/Navbar'

import HeroSection from './components/Home/HeroSection'

import AboutSection from './components/About/AboutSection'

import CertificatesSection from './components/Certificates/CertificatesSection'

import PortfolioSection from './components/Portfolio/PortfolioSection'

import ContactSection from './components/Contact/ContactSection'

import CursorGlow from './components/Common/CursorGlow'

import CustomCursor from './components/Common/CustomCursor'

import ThemeToggle from './components/Common/ThemeToggle'

import ParticlesBackground from './components/Common/ParticlesBackground'

import ScrollProgress from './components/Common/ScrollProgress'

import MouseSpotlight from './components/Common/MouseSpotlight'

import TechStack from './components/Common/TechStack'

import StatsSection from './components/Common/StatsSection'

import Loader from './components/Common/Loader'

import { useTheme } from './context/ThemeContext'

function App() {
  const { darkMode } = useTheme()

  const [loading, setLoading] =
    useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2800)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* LOADER */}

      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {/* MAIN APP */}

      {!loading && (
        <div
          className={`
            min-h-screen

            relative
            overflow-hidden

            transition-all
            duration-700

            ${
              darkMode
                ? `
                  bg-[#030712]
                  text-white
                `
                : `
                  bg-[#e2e8f0]
                  text-black
                `
            }
          `}
        >
          {/* BACKGROUND EFFECTS */}

          <ParticlesBackground />

          <MouseSpotlight />

          {/* SCROLL PROGRESS */}

          <ScrollProgress />

          {/* CURSORS */}

          <CustomCursor />

          <CursorGlow />

          {/* THEME TOGGLE */}

          <ThemeToggle />

          {/* MAIN CONTENT */}

          <div className="relative z-20">
            <Navbar />

            <HeroSection />

            {/* TECH STACK */}

            <TechStack />

            {/* STATS */}

            <StatsSection />

            <AboutSection />

            <CertificatesSection />

            <PortfolioSection />

            <ContactSection />
          </div>
        </div>
      )}
    </>
  )
}

export default App
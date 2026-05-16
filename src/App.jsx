import Navbar from './components/Navbar/Navbar'
import HeroSection from './components/Home/HeroSection'
import AboutSection from './components/About/AboutSection'
import CertificatesSection from './components/Certificates/CertificatesSection'
import PortfolioSection from './components/Portfolio/PortfolioSection'
import ContactSection from './components/Contact/ContactSection'

import CursorGlow from './components/Common/CursorGlow'
import CustomCursor from './components/Common/CustomCursor'

function App() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden cursor-none">
      <CustomCursor />

      <CursorGlow />

      <Navbar />

      <HeroSection />

      <AboutSection />

      <CertificatesSection />

      <PortfolioSection />

      <ContactSection />
    </div>
  )
}

export default App
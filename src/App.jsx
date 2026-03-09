import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import BeforeAfter from './components/BeforeAfter'
import Reviews from './components/Reviews'
import Location from './components/Location'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <About />
      <BeforeAfter />
      <Reviews />
      <FAQ />
      <CTA />
      <Location />
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default App

import Navbar from './components/Navbar'
import FadeIn from './components/FadeIn'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Results from './sections/Results'
import Testimonials from './sections/Testimonials'
import Booking from './sections/Booking'
import FAQ from './sections/FAQ'
import Footer from './sections/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Results />
        <Testimonials />
        <Booking />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

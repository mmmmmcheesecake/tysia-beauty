import { useCallback, useState } from 'react'
import Header from './components/Header'
import RulesDialog from './components/RulesDialog'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Gallery from './sections/Gallery'
import Testimonials from './sections/Testimonials'
import Faq from './sections/Faq'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

export default function App() {
  const [rulesOpen, setRulesOpen] = useState(false)
  const openRules = useCallback(() => setRulesOpen(true), [])
  const closeRules = useCallback(() => setRulesOpen(false), [])

  return (
    <>
      <a className="skip-link" href="#main">
        Przejdź do treści
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Faq onOpenRules={openRules} />
        <Contact onOpenRules={openRules} />
      </main>
      <Footer onOpenRules={openRules} />
      <RulesDialog open={rulesOpen} onClose={closeRules} />
    </>
  )
}

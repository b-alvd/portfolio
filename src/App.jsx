import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Stack from './sections/Stack'
import Projects from './sections/Projects'
import Offers from './sections/Offers'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import ScrollTop from './components/ScrollTop'
import Loader from './components/Loader'
import QuoteModal from './components/QuoteModal'
import Legal, { isLegalPath } from './pages/Legal'

// Routage minimal : vercel.json renvoie toutes les URL vers index.html
const path = window.location.pathname.replace(/\/+$/, '') || '/'

function Home() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Offers />
        <Stack />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <QuoteModal />
    </>
  )
}

export default function App() {
  return isLegalPath(path) ? <Legal path={path} /> : <Home />
}

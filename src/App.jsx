import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ExperienceSection from './components/ExperienceSection'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Certificate from './components/Certificate'
import ScrollProgress from './components/ScrollProgress'
import PortfolioChat from './components/PortfolioChat'

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ExperienceSection />
        <About />
        <Services />
        <Portfolio />
        <Certificate />
      </main>
      <PortfolioChat />
    </>
  )
}

export default App

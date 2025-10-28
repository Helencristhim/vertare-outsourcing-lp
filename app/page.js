import Header from '../components/Header'
import Hero from '../components/Hero'
import Problems from '../components/Problems'
import Solution from '../components/Solution'
import Benefits from '../components/Benefits'
import Differentials from '../components/Differentials'
import SocialProof from '../components/SocialProof'
import HowItWorks from '../components/HowItWorks'
import FinalCTA from '../components/FinalCTA'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Problems />
      <Solution />
      <Benefits />
      <Differentials />
      <SocialProof />
      <HowItWorks />
      <FinalCTA />
      <Contact />
      <Footer />
    </main>
  )
}

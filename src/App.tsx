import { FinalCta } from './components/FinalCta'
import { Fixes } from './components/Fixes'
import { Footer } from './components/Footer'
import { Gallery } from './components/Gallery'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowWeWork } from './components/HowWeWork'
import { LocalPresence } from './components/LocalPresence'
import { Marquee } from './components/Marquee'
import { MobileBar } from './components/MobileBar'
import { Services } from './components/Services'
import { SocialSupport } from './components/SocialSupport'
import { Team } from './components/Team'
import { WhyUs } from './components/WhyUs'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Fixes />
        <Services />
        <HowWeWork />
        <WhyUs />
        <SocialSupport />
        <Team />
        <LocalPresence />
        <Gallery />
        <FinalCta />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

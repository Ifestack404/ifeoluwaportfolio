import usePageTitle from '../hooks/usePageTitle'
import Hero from '../components/Hero'
import MyWebsitesShowcase from '../components/MyWebsitesShowcase'
import Testimonials from '../components/Testimonials'
import SkillsSection from '../components/SkillsSection'
import CTASection from '../components/CTASection'
import WorkProcess from '../components/WorkProcess'
import About from '../components/About'
import Team from '../components/Team'
import { ServicesStrip, WaysToWork, Faq } from '../components/BuyerSections'
import { pageMeta } from '../data/site'

export default function HomePage() {
  usePageTitle(pageMeta.home)

  return (
    <main>
      <Hero />
      <ServicesStrip />
      <MyWebsitesShowcase />
      <SkillsSection preview />
      <WaysToWork />
      <WorkProcess />
      <About />
      <Team />
      <Faq />
      <Testimonials />
      <CTASection />
    </main>
  )
}

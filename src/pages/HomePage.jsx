import usePageTitle from '../hooks/usePageTitle'
import Hero from '../components/Hero'
import MyWebsitesShowcase from '../components/MyWebsitesShowcase'
import Testimonials from '../components/Testimonials'
import SkillsSection from '../components/SkillsSection'
import CTASection from '../components/CTASection'
import WorkProcess from '../components/WorkProcess'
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
      <Faq />
      <Testimonials />
      <CTASection />
    </main>
  )
}

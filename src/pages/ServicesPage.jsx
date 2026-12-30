import usePageTitle from '../hooks/usePageTitle'
import PageHeader from '../components/PageHeader'
import Services from '../components/Services'
import WorkProcess from '../components/WorkProcess'
import CTASection from '../components/CTASection'
import { pageMeta } from '../data/site'

export default function ServicesPage() {
  usePageTitle(pageMeta.services)

  return (
    <main>
      <PageHeader
        eyebrow="Services"
        title="Web development & AI automation services"
        description="From business websites and online stores to AI chatbots and automation workflows — every project is built for your brand and your customers."
      />
      <Services />
      <WorkProcess />
      <CTASection />
    </main>
  )
}

import usePageTitle from '../hooks/usePageTitle'
import PageHeader from '../components/PageHeader'
import SkillsSection from '../components/SkillsSection'
import CTASection from '../components/CTASection'
import { pageMeta } from '../data/site'

export default function SkillsPage() {
  usePageTitle(pageMeta.skills)

  return (
    <main>
      <PageHeader
        eyebrow="Skills"
        title="Skills & expertise"
        description="The stack I build with, grouped by what it does for your project — with proof you can click, not percentages you have to trust."
      />
      <SkillsSection />
      <CTASection />
    </main>
  )
}

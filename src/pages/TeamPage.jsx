import usePageTitle from '../hooks/usePageTitle'
import PageHeader from '../components/PageHeader'
import Team from '../components/Team'
import { brand, pageMeta } from '../data/site'

export default function TeamPage() {
  usePageTitle(pageMeta.team)

  return (
    <main>
      <PageHeader
        eyebrow="Team"
        title={`The team behind ${brand.name}`}
        description="Full-stack development and AI engineering depth behind every build."
      />
      <Team />
    </main>
  )
}

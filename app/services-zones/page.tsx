import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Ramanthapur Home Tuition Service Area',
  description:
    'Ramanthapur is the primary area for home tuition enquiries. Families in nearby Hyderabad localities can ask about travel and tutor availability.',
  keywords: [
    'home tuition in Ramanthapur',
    'home tutors Ramanthapur',
    'Ramanthapur Hyderabad',
    'nearby home tuition enquiries',
  ],
  alternates: { canonical: '/services-zones' },
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Ramanthapur and nearby localities"
        description="Ramanthapur is the primary location. Enquiries from nearby areas are considered individually, with travel and tutor availability confirmed before any arrangement."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}

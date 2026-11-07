import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Services } from '@/components/site/services'
import { HowItWorks } from '@/components/site/how-it-works'

export const metadata: Metadata = {
  title: 'Home Tuition Services in Ramanthapur',
  description:
    'Explore one-to-one home tuition enquiries for school subjects in Ramanthapur, Hyderabad. Class, curriculum, schedule and tutor availability are discussed individually.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services"
        title="Home tuition services in Ramanthapur"
        description="Ask about one-to-one tuition, school subjects, exam preparation and homework support. Availability is confirmed for each enquiry."
        breadcrumbItems={[{ label: 'Services' }]}
      />
      <Services />
      <HowItWorks />
    </PageShell>
  )
}

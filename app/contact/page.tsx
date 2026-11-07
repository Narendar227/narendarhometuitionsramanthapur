import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { MapSection } from '@/components/site/map-section'

export const metadata: Metadata = {
  title: 'Contact Home Tuition in Ramanthapur',
  description:
    'Call, WhatsApp or send a parent enquiry about home tuition in Ramanthapur, Hyderabad. Share class, subjects and preferred timing to discuss availability.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="Contact Narendar Home Tuitions in Ramanthapur"
        description="Call, WhatsApp or send an enquiry to discuss home tuition options and tutor availability in Ramanthapur, Hyderabad."
        breadcrumbItems={[{ label: 'Contact Us' }]}
      />
      <MapSection />
    </PageShell>
  )
}

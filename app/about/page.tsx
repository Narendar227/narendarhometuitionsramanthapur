import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { About } from '@/components/site/about'

export const metadata: Metadata = {
  title: 'About Home Tuition in Ramanthapur',
  description:
    'Learn how families in Ramanthapur, Hyderabad can enquire about one-to-one home tuition, school subjects and tutor availability.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="About Narendar Home Tuitions in Ramanthapur"
        description="Families can share a student’s class, subjects and schedule to discuss home tuition options in Ramanthapur."
        breadcrumbItems={[{ label: 'About Us' }]}
      />
      <About />
    </PageShell>
  )
}

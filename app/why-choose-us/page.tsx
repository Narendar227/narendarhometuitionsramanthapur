import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Home Tuition Enquiries in Ramanthapur',
  description:
    'Learn how parents can share class, subject, curriculum and schedule details to discuss home tuition availability in Ramanthapur.',
  alternates: { canonical: '/why-choose-us' },
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="A clear home tuition enquiry in Ramanthapur"
        description="Share the student’s requirements and discuss tutor options, schedule and availability before making an arrangement."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}

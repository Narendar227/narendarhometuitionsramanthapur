import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'Parent Feedback for Ramanthapur Home Tuition',
  description:
    'Narendar Home Tuitions publishes parent, student or tutor feedback only with permission. No testimonials are currently published on this page.',
  alternates: { canonical: '/testimonials' },
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Testimonials"
        title="Parent feedback shared with permission"
        description="No parent, student or tutor reviews are currently published for this Ramanthapur home tuition service. Any future feedback will be shared only with permission."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <Testimonials />
    </PageShell>
  )
}

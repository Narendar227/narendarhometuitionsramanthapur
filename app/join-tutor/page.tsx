import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinTutorForm } from '@/components/site/join-tutor-form'

export const metadata: Metadata = {
  title: 'Tutor Registration in Ramanthapur',
  description:
    'Share a teaching profile for home tuition enquiries in Ramanthapur and nearby Hyderabad localities. Requirements and availability are discussed individually.',
  alternates: { canonical: '/join-tutor' },
}

export default function JoinTutorPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Tutor"
        title="Share a tutor profile for Ramanthapur enquiries"
        description="Add your teaching details and preferred localities. Any suitable requirements and next steps can be discussed individually."
        breadcrumbItems={[{ label: 'Join as Tutor' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinTutorForm />
        </div>
      </section>
    </PageShell>
  )
}

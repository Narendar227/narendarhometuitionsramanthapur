import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { JoinParentForm } from '@/components/site/join-parent-form'

export const metadata: Metadata = {
  title: 'Enquire About a Home Tutor in Ramanthapur',
  description:
    'Share the student’s class, subjects, curriculum and preferred schedule to discuss home tuition options and tutor availability in Ramanthapur, Hyderabad.',
  alternates: { canonical: '/join-parent' },
}

export default function JoinParentPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Join as Parent"
        title="Enquire about a home tutor in Ramanthapur"
        description="Share class, curriculum, subjects, locality and preferred timing to discuss relevant tutor availability."
        breadcrumbItems={[{ label: 'Join as Parent' }]}
      />
      <section className="bg-secondary/40 py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <JoinParentForm />
        </div>
      </section>
    </PageShell>
  )
}

import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Curriculum } from '@/components/site/curriculum'

export const metadata: Metadata = {
  title: 'Maths, Science & English Tuition in Ramanthapur',
  description:
    'Ask about Maths, Science, English and other school subjects in Ramanthapur, Hyderabad. Class, curriculum and tutor availability are confirmed individually.',
  alternates: { canonical: '/subjects' },
}

export default function SubjectsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Subjects"
        title="Maths, Science and English tuition enquiries in Ramanthapur"
        description="Share a class, subject and curriculum to discuss relevant tutor availability in Ramanthapur."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Subjects' },
        ]}
      />
      <Curriculum />
    </PageShell>
  )
}

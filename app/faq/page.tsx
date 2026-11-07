import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Faq } from '@/components/site/faq'

export const metadata: Metadata = {
  title: 'Home Tuition FAQs in Ramanthapur',
  description:
    'Answers about home tuition enquiries, subjects, curricula, nearby localities and tutor availability in Ramanthapur, Hyderabad.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title="Home tuition FAQs for Ramanthapur"
        description="Find answers about subjects, class details, nearby localities and tutor availability for Ramanthapur enquiries."
        breadcrumbItems={[{ label: 'FAQ' }]}
      />
      <Faq />
    </PageShell>
  )
}

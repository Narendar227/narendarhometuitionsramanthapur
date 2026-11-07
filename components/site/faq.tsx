'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FAQS = [
  { q: 'How can I enquire about home tuition in Ramanthapur?', a: 'Use the parent enquiry form or call or WhatsApp the number on this site. Share the student’s class, board, subjects, locality and preferred schedule so tutor availability can be discussed.' },
  { q: 'Which classes and subjects can I ask about?', a: 'The site lists school-age classes through intermediate and degree enquiries, plus subjects such as Maths, Science, English, languages, commerce and social studies. Availability depends on the specific class and subject.' },
  { q: 'Which curricula can I mention in an enquiry?', a: 'CBSE, ICSE, Telangana State Board, IB and IGCSE are listed on this site. Include the student’s exact curriculum and class so availability can be discussed.' },
  { q: 'Can I ask about nearby localities?', a: 'Ramanthapur is the primary location. Families in Uppal, Habsiguda, Amberpet, Tarnaka, Nacharam or Boduppal can enquire; travel and tutor schedules need to be confirmed individually.' },
  { q: 'Is tutor availability or an academic result guaranteed?', a: 'No tutor, schedule, start date or academic result is guaranteed by this website. Options and expectations are discussed before any arrangement is confirmed.' },
  { q: 'How does a home tuition enquiry work?', a: 'Submit the parent form or contact the business by phone or WhatsApp. The form prepares a WhatsApp message for you to review and send.' },
  { q: 'What details should I include?', a: 'Share the student’s class, subjects, curriculum, locality, preferred times and any learning requirements you would like to discuss.' },
  { q: 'How do I contact Narendar Home Tuitions in Ramanthapur?', a: 'Call or WhatsApp the contact number shown on this site, or use the parent enquiry form. You can also open the Ramanthapur map location from the contact page.' },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
      >
        <span className="text-base font-semibold text-brand">{q}</span>
        <span
          className={cn(
            'inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors',
            open ? 'bg-brand text-brand-foreground' : 'bg-secondary text-brand',
          )}
        >
          {open ? <Minus className="size-4" /> : <Plus className="size-4" />}
        </span>
      </button>
      <div
        className={cn(
          'grid transition-all duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function Faq({ limit }: { limit?: number }) {
  const visibleFaqs = typeof limit === 'number' ? FAQS.slice(0, limit) : FAQS
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: visibleFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section id="faq" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Home tuition FAQs for Ramanthapur"
          description="Answers about subjects, class, curriculum, nearby localities and tutor availability in Ramanthapur, Hyderabad."
          className="mx-auto"
        />

        <div className="mt-12 flex flex-col gap-4">
          {visibleFaqs.map((faq, i) => (
            <ScrollReveal key={faq.q} delay={(i % 4) * 60}>
              <FaqItem q={faq.q} a={faq.a} />
            </ScrollReveal>
          ))}
        </div>
        {typeof limit === 'number' && limit < FAQS.length ? (
          <div className="mt-8 flex justify-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 px-5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-secondary"
            >
              View all questions
              <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  )
}

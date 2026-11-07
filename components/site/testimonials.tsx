import Link from 'next/link'
import { MessageSquareText } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

export function Testimonials({ isHomepage = false }: { isHomepage?: boolean }) {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Parent feedback"
          title={isHomepage ? 'Feedback shared with permission' : 'No published reviews yet'}
          description={
            isHomepage
              ? 'We do not use sample quotes or star ratings. Any feedback shown here will be shared only with permission.'
              : 'There are no parent, student or tutor testimonials published on this page. Feedback will be added only with permission.'
          }
          className="mx-auto"
        />

        <ScrollReveal className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-5 rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-10">
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-brand/10 text-brand">
            <MessageSquareText className="size-7" />
          </span>
          <div className="flex flex-col gap-2">
            <h3 className="font-serif text-2xl font-semibold text-brand">
              {isHomepage ? 'Looking for home tuition in Ramanthapur?' : 'Ask about current tutor availability'}
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Share the student’s class, subjects and preferred schedule to discuss available options. No tutor, timing or academic result is promised before confirmation.
            </p>
          </div>
          <Link
            href={isHomepage ? '/join-parent' : '/contact'}
            className="inline-flex h-11 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
          >
            {isHomepage ? 'Ask about tuition' : 'Contact us'}
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}

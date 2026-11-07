import Link from 'next/link'
import {
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  Home,
  PencilRuler,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'Home tuition in Ramanthapur',
    desc: 'Ask about one-to-one tutoring at home. Location, schedule and tutor availability are discussed before any arrangement.',
  },
  {
    icon: UserRound,
    title: 'One-to-one learning',
    desc: 'Share the student’s class, subjects and learning priorities to guide a conversation about available options.',
  },
  {
    icon: GraduationCap,
    title: 'Maths, Science & English',
    desc: 'Enquire about support for core school subjects, subject to class, schedule and tutor availability.',
  },
  {
    icon: BookOpenCheck,
    title: 'Exam preparation enquiries',
    desc: 'Discuss revision and practice needs for upcoming school examinations; academic results are not guaranteed.',
  },
  {
    icon: PencilRuler,
    title: 'Homework and concept practice',
    desc: 'Describe the subjects or topics where a student would like additional explanation or practice.',
  },
  {
    icon: TrendingUp,
    title: 'Class and curriculum enquiries',
    desc: 'Include the student’s grade and curriculum so availability for the specific requirement can be discussed.',
  },
]

export function Services({ limit }: { limit?: number }) {
  const visibleServices = typeof limit === 'number' ? SERVICES.slice(0, limit) : SERVICES

  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Home Tuition"
          title="Home tuition enquiries in Ramanthapur"
          description="Explore one-to-one home tuition enquiries for school subjects in Ramanthapur, Hyderabad. Tutor, schedule and curriculum availability are discussed individually."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>

        {typeof limit === 'number' && limit < SERVICES.length ? (
          <ScrollReveal className="mt-10 flex justify-center">
            <Link
              href="/services"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/20 transition-colors hover:bg-brand/90"
            >
              View all services
              <ArrowRight className="size-4" />
            </Link>
          </ScrollReveal>
        ) : null}
      </div>
    </section>
  )
}

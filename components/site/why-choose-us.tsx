import {
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  MapPin,
  UserRound,
  Users,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: MapPin,
    title: 'Ramanthapur enquiries',
    desc: 'Ramanthapur is the primary location. Nearby requests can be discussed and confirmed individually.',
  },
  {
    icon: UserRound,
    title: 'One-to-one format',
    desc: 'Ask about individual home tuition and share the subjects where a student would like support.',
  },
  {
    icon: ClipboardCheck,
    title: 'Class and curriculum details',
    desc: 'Include the student’s class, board and subjects so tutor availability can be discussed clearly.',
  },
  {
    icon: CalendarClock,
    title: 'Preferred schedule',
    desc: 'Share preferred days and times; an actual schedule is confirmed only after discussion.',
  },
  {
    icon: IndianRupee,
    title: 'Fee discussion',
    desc: 'Ask about fees and requirements before deciding whether to proceed with an enquiry.',
  },
  {
    icon: BrainCircuit,
    title: 'Subject focus',
    desc: 'Describe the subjects or topics the student is working on to guide the conversation.',
  },
  {
    icon: Users,
    title: 'Parent-led requirements',
    desc: 'Parents can share learning priorities, preferred format and any questions in the enquiry form.',
  },
  {
    icon: MapPin,
    title: 'Nearby localities',
    desc: 'Travel and tutor availability outside Ramanthapur are checked individually before arrangements.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A clear starting point for home tuition in Ramanthapur"
          description="Share class, subject, curriculum and preferred schedule details, then discuss tutor availability before making an arrangement."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

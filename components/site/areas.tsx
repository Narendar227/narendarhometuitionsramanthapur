import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { NEARBY_LOCALITIES, PRIMARY_LOCATION } from '@/lib/site'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const AREAS = [PRIMARY_LOCATION, ...NEARBY_LOCALITIES]

export function Areas({ isHomepage = true }: { isHomepage?: boolean }) {
  // Keep the homepage focused on the primary locality; the route lists nearby areas.
  const displayAreas = isHomepage ? AREAS.slice(0, 1) : AREAS

  return (
    <section id="areas" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Zones"
          title={isHomepage ? 'Home tuition in Ramanthapur' : 'Nearby localities around Ramanthapur'}
          description={isHomepage
            ? 'Ramanthapur is the primary location. Enquiries from nearby Hyderabad localities can be discussed individually.'
            : 'Ramanthapur is the primary location. Families in nearby localities can enquire, with travel and tutor availability confirmed individually before any arrangement.'
          }
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {displayAreas.map((area, i) => (
            <ScrollReveal
              key={area}
              delay={(i % 3) * 80}
              className="group flex items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <MapPin className="size-4" />
              </span>
              <span className="text-sm font-medium text-brand">{area}</span>
            </ScrollReveal>
          ))}
        </div>

        {isHomepage && (
          <ScrollReveal delay={200} className="mt-10 flex justify-center">
            <Link
              href="/services-zones"
              className={cn(buttonVariants(), 'h-12 gap-2 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90')}
            >
              Ask about nearby localities
              <ArrowRight className="size-5" />
            </Link>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}

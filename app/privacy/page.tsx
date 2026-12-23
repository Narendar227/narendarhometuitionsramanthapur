import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { BUSINESS_NAME } from '@/lib/site'
import { PHONE_DISPLAY, WHATSAPP_URL } from '@/components/site/site-data'

export const metadata: Metadata = {
  title: 'Privacy Notice for Ramanthapur Enquiries',
  description:
    'Read how parent, tutor and contact enquiries for Narendar Home Tuitions are prepared and shared from this website.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Privacy"
        title="Privacy notice for Ramanthapur enquiries"
        description="How this website handles parent, tutor and contact enquiry details."
      />
      <section className="bg-background py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-10">
            <div className="flex flex-col gap-8 text-sm leading-relaxed text-muted-foreground">
              <div className="flex flex-col gap-3">
                <h2 className="font-serif text-2xl font-semibold text-brand">WhatsApp enquiries</h2>
                <p>
                  When you submit a parent, tutor or contact form, this website prepares a message and opens WhatsApp. The message is not sent to {BUSINESS_NAME} until you choose to send it in WhatsApp.
                </p>
                <p>
                  The details you enter are included in the WhatsApp link that opens. WhatsApp and its provider handle that information under their own terms and privacy practices.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-serif text-2xl font-semibold text-brand">Website storage and analytics</h2>
                <p>
                  This website does not submit enquiry form details to its own database. The deployed website uses Vercel Analytics for site usage measurement. See the{' '}
                  <a
                    href="https://vercel.com/legal/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline underline-offset-4"
                  >
                    Vercel privacy policy
                  </a>{' '}
                  for information about its data handling.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <h2 className="font-serif text-2xl font-semibold text-brand">Questions</h2>
                <p>
                  For a question about an enquiry, WhatsApp {BUSINESS_NAME} at{' '}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand underline underline-offset-4"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}

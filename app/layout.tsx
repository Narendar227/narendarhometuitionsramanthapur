import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import { BUSINESS_NAME, PRIMARY_LOCATION, SITE_URL } from '@/lib/site'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Home Tuition in Ramanthapur, Hyderabad | Narendar Home Tuitions',
    template: '%s | Narendar Home Tuitions',
  },
  description:
    'Enquire about one-to-one home tuition for school students in Ramanthapur, Hyderabad. Discuss Maths, Science, English, class, curriculum and tutor availability with Narendar Home Tuitions.',
  keywords: [
    'home tuition in Ramanthapur',
    'home tutors in Ramanthapur',
    'home tuition teachers in Ramanthapur',
    'private tutors in Ramanthapur',
    'home tuition for school students in Ramanthapur',
    'Maths tutors in Ramanthapur',
    'Science tuition in Ramanthapur',
    'English tutors in Ramanthapur',
    'home tuition Hyderabad',
    'Narendar Home Tuitions',
  ],
  authors: [{ name: BUSINESS_NAME }],
  creator: BUSINESS_NAME,
  icons: { icon: '/favicon.svg' },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    title: 'Home Tuition in Ramanthapur, Hyderabad | Narendar Home Tuitions',
    description:
      'Home tuition enquiries for school students in Ramanthapur, Hyderabad. Share class, subjects, curriculum and preferred schedule to discuss tutor availability.',
    images: [
      {
        url: '/images/narendar-logo.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions, Ramanthapur logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Tuition in Ramanthapur, Hyderabad | Narendar Home Tuitions',
    description:
      'Enquire about home tuition for school students in Ramanthapur. Discuss subjects, class, curriculum and availability.',
    images: ['/images/narendar-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#001850',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: BUSINESS_NAME,
  image: `${SITE_URL}/images/narendar-logo.png`,
  url: SITE_URL,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Home tuition enquiries for school students in Ramanthapur, Hyderabad. Class, curriculum, subject, schedule and tutor availability can be discussed before any arrangement is confirmed.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '9GWJ+46',
    addressLocality: PRIMARY_LOCATION,
    addressRegion: 'Telangana',
    addressCountry: 'IN',
  },
  areaServed: {
    '@type': 'Place',
    name: `${PRIMARY_LOCATION}, Hyderabad`,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

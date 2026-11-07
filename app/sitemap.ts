import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

const pages = [
  { path: '', priority: 1 },
  { path: 'about', priority: 0.7 },
  { path: 'services', priority: 0.9 },
  { path: 'subjects', priority: 0.8 },
  { path: 'services-zones', priority: 0.7 },
  { path: 'why-choose-us', priority: 0.7 },
  { path: 'testimonials', priority: 0.5 },
  { path: 'faq', priority: 0.6 },
  { path: 'contact', priority: 0.8 },
  { path: 'join-parent', priority: 0.7 },
  { path: 'join-tutor', priority: 0.5 },
  { path: 'privacy', priority: 0.3 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return pages.map(({ path, priority }) => ({
    url: path ? `${SITE_URL}/${path}` : SITE_URL,
    lastModified: now,
    changeFrequency: 'monthly',
    priority,
  }))
}

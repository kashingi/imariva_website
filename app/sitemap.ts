import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/site-config'
import { SERVICE_PILLARS } from '@/lib/services-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE_CONFIG.lastModified)

  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_PILLARS.map((service) => ({
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  return [
    {
      url: SITE_CONFIG.url,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}/services`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_CONFIG.url}/solutions`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...serviceRoutes,
  ]
}

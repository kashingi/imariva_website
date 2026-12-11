import { SITE_CONFIG } from "@/lib/site-config"
import { FAQS, FLAGSHIP_SOLUTIONS, SERVICE_PILLARS, type ServicePillar } from "@/lib/services-data"

type JsonLdData = Record<string, unknown>

export function JsonLd({ data }: { data: JsonLdData | JsonLdData[] }) {
  return (
    <script
      type="application/ld+json"
      // Safe serialization escaping '<' to prevent script tag breakouts
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}

export function buildOrganizationSchema(): JsonLdData {
  const { url, name, shortName, tagline, description, contact, location, socials } = SITE_CONFIG

  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "Organization"],
    "@id": `${url}/#organization`,
    name,
    alternateName: shortName,
    url,
    logo: {
      "@type": "ImageObject",
      url: `${url}/images/imariva-logo.png`,
      width: 182,
      height: 159,
    },
    image: `${url}/opengraph-image`,
    slogan: tagline,
    description,
    email: contact.email,
    telephone: contact.phones[0].raw,
    contactPoint: contact.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.raw,
      contactType: "customer service",
      areaServed: location.countryCode,
      availableLanguage: ["English"],
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressCountry: location.countryCode,
    },
    areaServed: location.areaServed.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "13:00",
      },
    ],
    sameAs: [socials.tiktok, socials.instagram],
    knowsAbout: [
      "Human Capital Advisory",
      "Human Resources Consulting",
      "Outsourced HR",
      "Talent Acquisition and Recruitment",
      "Performance Management",
      "Organizational Development",
      "Business Advisory",
      "Business Plan Writing",
      "ATS CV Revamp",
      "LinkedIn Profile Optimization",
    ],
  }
}

export function buildWebSiteSchema(): JsonLdData {
  const { url, name, shortName, description } = SITE_CONFIG
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    url,
    name: shortName,
    alternateName: name,
    description,
    inLanguage: "en-KE",
    publisher: {
      "@id": `${url}/#organization`,
    },
  }
}

export function buildOfferCatalogSchema(): JsonLdData {
  const { url } = SITE_CONFIG
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: "IMARIVA Human Capital & Business Advisory Services",
    itemListElement: [
      ...SERVICE_PILLARS.map((pillar) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: pillar.title,
          description: pillar.summary,
          url: `${url}/services/${pillar.slug}`,
          provider: { "@id": `${url}/#organization` },
          areaServed: "Kenya",
        },
      })),
      ...FLAGSHIP_SOLUTIONS.map((solution) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: solution.name,
          description: `${solution.tagline} ${solution.body}`,
          url: `${url}/solutions#${solution.slug}`,
          provider: { "@id": `${url}/#organization` },
          areaServed: "Kenya",
        },
      })),
    ],
  }
}

export function buildFaqSchema(): JsonLdData {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]): JsonLdData {
  const { url } = SITE_CONFIG
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? url : `${url}${item.path}`,
    })),
  }
}

export function buildServiceDetailSchema(service: ServicePillar): JsonLdData {
  const { url } = SITE_CONFIG
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}/services/${service.slug}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    url: `${url}/services/${service.slug}`,
    provider: { "@id": `${url}/#organization` },
    areaServed: {
      "@type": "Country",
      name: "Kenya",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.title} Offerings`,
      itemListElement: service.items.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item,
        },
      })),
    },
  }
}

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SectionHeading } from "@/components/section-heading"
import { ServiceIcon } from "@/components/service-icon"
import { JsonLd, buildBreadcrumbSchema, buildOfferCatalogSchema } from "@/components/seo/json-ld"
import { SERVICE_PILLARS } from "@/lib/services-data"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "HR & Business Advisory Services in Kenya",
  description:
    "Explore IMARIVA's HR and business advisory services in Nairobi, Kenya: HR foundation, recruitment, performance, org development, CV revamp & outsourced HR.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "HR & Business Advisory Services in Kenya | IMARIVA",
    description:
      "Practical human capital, HR foundation, recruitment, business advisory, career documents, and outsourced HR solutions in Kenya.",
    url: `${SITE_CONFIG.url}/services`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_CONFIG.tagline }],
  },
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          buildOfferCatalogSchema(),
        ]}
      />
      <SiteHeader />
      <main id="main-content">
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/70">
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-gold">Services</span>
            </nav>

            <span className="inline-block rounded-full border border-gold/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Our Services
            </span>
            <h1 className="mt-5 max-w-3xl text-balance font-serif text-3xl font-bold leading-tight md:text-5xl">
              Practical Human Capital &amp; Business Advisory in Kenya
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              Everything your people function needs, in one place—scalable solutions built for startups, small
              businesses, growing SMEs, and career professionals in Nairobi and across Kenya.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionHeading
            eyebrow="Service Directory"
            title="Eight integrated pillars across people, organization and business"
            description="Select any practice area below to view detailed deliverables, ideal fit, and how we help you implement lasting systems."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((group) => (
              <article
                key={group.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-colors hover:border-gold"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">
                    <ServiceIcon icon={group.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="font-serif text-lg font-bold text-navy">{group.title}</h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{group.summary}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${group.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
                >
                  Explore {group.title} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-serif text-2xl font-bold text-navy md:text-3xl">
                Not sure which service or program fits your stage?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Explore our structured flagship programs or start with an IMARIVA HR Health Check&trade; to pinpoint
                gaps, risks, and priorities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/solutions"
                className="rounded-md border border-navy/25 bg-card px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
              >
                View flagship solutions
              </Link>
              <Link
                href="/#contact"
                className="rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                Book a consultation
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

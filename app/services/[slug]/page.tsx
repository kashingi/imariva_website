import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ServiceIcon } from "@/components/service-icon"
import { JsonLd, buildBreadcrumbSchema, buildServiceDetailSchema } from "@/components/seo/json-ld"
import { APPROACH_STEPS, SERVICE_PILLARS, getServiceBySlug } from "@/lib/services-data"
import { SITE_CONFIG } from "@/lib/site-config"

export function generateStaticParams() {
  return SERVICE_PILLARS.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    }
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.metaTitle} | IMARIVA`,
      description: service.metaDescription,
      url: `${SITE_CONFIG.url}/services/${service.slug}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_CONFIG.tagline }],
    },
  }
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const relatedServices = SERVICE_PILLARS.filter((item) => item.slug !== service.slug).slice(0, 3)

  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          buildServiceDetailSchema(service),
        ]}
      />
      <SiteHeader />
      <main id="main-content">
        <section className="bg-navy text-white">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
            <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/70">
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <Link href="/services" className="hover:text-gold">
                Services
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="text-gold">{service.title}</span>
            </nav>

            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gold text-navy">
                <ServiceIcon icon={service.icon} className="h-6 w-6" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                IMARIVA Practice Area
              </span>
            </div>

            <h1 className="mt-5 max-w-3xl text-balance font-serif text-3xl font-bold leading-tight md:text-5xl">
              {service.headline}
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              {service.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5"
              >
                Start a conversation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
              >
                Explore flagship solutions
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-bold text-navy md:text-3xl">What this service covers</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Designed for {service.audience.charAt(0).toLowerCase() + service.audience.slice(1)}
              </p>

              <ul className="mt-6 space-y-3.5">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                    <span className="text-sm leading-relaxed text-navy">{deliverable}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-12 font-serif text-2xl font-bold text-navy">How we deliver</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Every {service.title.toLowerCase()} engagement follows IMARIVA&apos;s practical five-step approach:
              </p>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {APPROACH_STEPS.map((step) => (
                  <li key={step.n} className="rounded-xl border border-border bg-card p-4 shadow-sm">
                    <span className="font-serif text-xl font-bold text-gold">{step.n}</span>
                    <h3 className="mt-1.5 font-serif text-base font-bold text-navy">{step.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <h2 className="font-serif text-lg font-bold text-navy">Specific capabilities</h2>
                <ul className="mt-4 space-y-2.5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-gold/40 bg-navy p-6 text-white">
                <h2 className="font-serif text-lg font-bold text-white">Speak with IMARIVA</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  Serving businesses and professionals in Nairobi and across Kenya. Mon–Fri 8:00 AM–5:00 PM, Sat 8:00
                  AM–1:00 PM.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center rounded-md bg-gold px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-gold-soft"
                  >
                    Book a consultation
                  </Link>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.primaryWhatsApp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-md border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Related Services</span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-navy">Explore other IMARIVA capabilities</h2>
              </div>
              <Link href="/services" className="text-sm font-semibold text-navy hover:text-gold">
                View all services &rarr;
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedServices.map((item) => (
                <article key={item.slug} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy text-gold">
                      <ServiceIcon icon={item.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="font-serif text-lg font-bold text-navy">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                  <Link
                    href={`/services/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold"
                  >
                    Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

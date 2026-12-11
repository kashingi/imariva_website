import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SectionHeading } from "@/components/section-heading"
import { JsonLd, buildBreadcrumbSchema, buildOfferCatalogSchema } from "@/components/seo/json-ld"
import { APPROACH_STEPS, FLAGSHIP_SOLUTIONS } from "@/lib/services-data"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Flagship HR Solutions for SMEs in Kenya",
  description:
    "Explore IMARIVA's structured HR programs in Kenya: HR Health Check, IMARIVA Start, IMARIVA Grow, IMARIVA Scale, and outsourced IMARIVA HR Partner.",
  alternates: {
    canonical: "/solutions",
  },
  openGraph: {
    title: "Flagship HR Solutions for SMEs in Kenya | IMARIVA",
    description:
      "Structured human capital programs designed around your business stage in Nairobi and across Kenya.",
    url: `${SITE_CONFIG.url}/solutions`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_CONFIG.tagline }],
  },
}

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Flagship Solutions", path: "/solutions" },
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
              <span className="text-gold">Flagship Solutions</span>
            </nav>

            <span className="inline-block rounded-full border border-gold/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              Flagship Solutions
            </span>
            <h1 className="mt-5 max-w-3xl text-balance font-serif text-3xl font-bold leading-tight md:text-5xl">
              Structured HR &amp; Business Programs Built Around Your Stage
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
              Move from informal and reactive people practices to structured, organization-driven systems designed for
              sustainable growth.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionHeading
            eyebrow="Programs"
            title="Choose the engagement that fits where your business is today"
          />

          <div className="mt-12 space-y-6">
            {FLAGSHIP_SOLUTIONS.map((solution) => (
              <article
                key={solution.slug}
                id={solution.slug}
                className="scroll-mt-24 rounded-xl border border-border bg-card p-7 shadow-sm md:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-1">
                    <h2 className="font-serif text-2xl font-bold text-navy">{solution.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-gold">{solution.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{solution.body}</p>
                  </div>

                  <div className="lg:col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      Ideal for
                    </p>
                    <p className="mt-1 text-sm text-navy">{solution.idealFor}</p>

                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {solution.focusAreas.map((area) => (
                        <li key={area} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                          {area}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-secondary">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <SectionHeading
              eyebrow="Our Approach"
              title="A clear path from informal to structured"
              description="Every flagship program follows our five-step methodology."
            />

            <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {APPROACH_STEPS.map((step) => (
                <li key={step.n} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <span className="font-serif text-2xl font-bold text-gold">{step.n}</span>
                  <h3 className="mt-2 font-serif text-lg font-bold text-navy">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                Book a consultation <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services" className="text-sm font-semibold text-navy hover:text-gold">
                Browse all 8 service pillars &rarr;
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

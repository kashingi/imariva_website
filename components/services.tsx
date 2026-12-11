import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { ServiceIcon } from "@/components/service-icon"
import { SERVICE_PILLARS } from "@/lib/services-data"

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything your people function needs, in one place"
          description="Practical, business-focused solutions you can scale up or down as your organization grows."
        />
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
        >
          View full service directory <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_PILLARS.map((group) => (
          <article key={group.slug} className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">
                <ServiceIcon icon={group.icon} className="h-5 w-5" />
              </span>
              <h3 className="font-serif text-lg font-bold text-navy">{group.title}</h3>
            </div>
            <ul className="mt-5 flex-1 space-y-2.5">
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
              Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

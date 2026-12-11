import Link from "next/link"
import { SectionHeading } from "@/components/section-heading"
import { ArrowRight, Stethoscope, Layers, Sprout, Rocket, Handshake, type LucideIcon } from "lucide-react"
import { FLAGSHIP_SOLUTIONS } from "@/lib/services-data"

const SOLUTION_ICONS: Record<string, LucideIcon> = {
  "hr-health-check": Stethoscope,
  "imariva-start": Layers,
  "imariva-grow": Sprout,
  "imariva-scale": Rocket,
  "imariva-hr-partner": Handshake,
}

export function FlagshipSolutions() {
  return (
    <section id="solutions" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Flagship Solutions"
          title="Structured programs designed around your stage"
          description="Choose the engagement that matches where your business is today and grow into the next one."
        />
        <Link
          href="/solutions"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
        >
          Compare programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FLAGSHIP_SOLUTIONS.map((s) => {
          const Icon = SOLUTION_ICONS[s.slug] ?? Layers
          return (
            <div
              key={s.name}
              className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-gold hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold text-navy">{s.name}</h3>
              <p className="mt-1 text-sm font-semibold text-gold">{s.tagline}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          )
        })}

        <div className="flex flex-col justify-center rounded-xl border border-dashed border-gold/50 bg-gold/5 p-7">
          <h3 className="font-serif text-lg font-bold text-navy">Not sure which fits?</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Start with an HR Health Check and we&apos;ll recommend the right path forward.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex w-fit items-center rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Book a consultation
          </a>
        </div>
      </div>
    </section>
  )
}

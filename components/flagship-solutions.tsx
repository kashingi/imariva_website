import { SectionHeading } from "@/components/section-heading"
import { Stethoscope, Layers, Sprout, Rocket, Handshake } from "lucide-react"

const SOLUTIONS = [
  {
    icon: Stethoscope,
    name: "IMARIVA HR Health Check\u2122",
    tagline: "Know where your HR stands.",
    body: "A diagnostic assessment identifying HR gaps, risks and priorities.",
  },
  {
    icon: Layers,
    name: "IMARIVA Start",
    tagline: "Build the Foundation.",
    body: "For startups and small businesses establishing professional HR systems.",
  },
  {
    icon: Sprout,
    name: "IMARIVA Grow",
    tagline: "Build the Team. Build the Systems.",
    body: "For growing SMEs strengthening their people and organizational systems.",
  },
  {
    icon: Rocket,
    name: "IMARIVA Scale",
    tagline: "Prepare for Sustainable Growth.",
    body: "For businesses preparing for expansion, restructuring or professionalization.",
  },
  {
    icon: Handshake,
    name: "IMARIVA HR Partner",
    tagline: "Your HR team, without the full-time overhead.",
    body: "Ongoing outsourced HR and advisory support.",
  },
]

export function FlagshipSolutions() {
  return (
    <section id="solutions" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading
        eyebrow="Flagship Solutions"
        title="Structured programs designed around your stage"
        description="Choose the engagement that matches where your business is today and grow into the next one."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SOLUTIONS.map((s) => (
          <div
            key={s.name}
            className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-1 hover:border-gold hover:shadow-md"
          >
            <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-gold">
              <s.icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-serif text-lg font-bold text-navy">{s.name}</h3>
            <p className="mt-1 text-sm font-semibold text-gold">{s.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}

        <div className="flex flex-col justify-center rounded-xl border border-dashed border-gold/50 bg-gold/5 p-7">
          <p className="font-serif text-lg font-bold text-navy">Not sure which fits?</p>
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

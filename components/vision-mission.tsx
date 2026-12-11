import { Eye, Target, Compass } from "lucide-react"

const PILLARS = [
  {
    icon: Eye,
    title: "Our Vision",
    body: "To become a trusted growth partner for ambitious businesses by transforming how they build, manage and develop their people.",
  },
  {
    icon: Target,
    title: "Our Mission",
    body: "To provide practical, accessible and strategic human capital and business solutions that enable startups and growing businesses to build strong teams, effective systems and sustainable organizations.",
  },
  {
    icon: Compass,
    title: "Our Promise",
    body: "Every client leaves with more clarity, better systems, stronger people practices, greater confidence and a stronger foundation for growth.",
  },
]

export function VisionMission() {
  return (
    <section className="bg-secondary" aria-labelledby="vision-mission-heading">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 id="vision-mission-heading" className="sr-only">
          Our Vision, Mission and Promise
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {PILLARS.map((p) => (
            <div key={p.title} className="rounded-xl border border-border bg-card p-7 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy text-gold">
                <p.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-bold text-navy">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

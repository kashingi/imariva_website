import { SectionHeading } from "@/components/section-heading"
import { Users, Building2, Briefcase, TrendingUp } from "lucide-react"

const AREAS = [
  {
    icon: Users,
    title: "Human Capital",
    body: "Helping businesses attract, manage, develop and retain the right people.",
  },
  {
    icon: Building2,
    title: "Organization",
    body: "Helping businesses build structures, roles, processes and systems that support growth.",
  },
  {
    icon: Briefcase,
    title: "Business",
    body: "Helping founders and management improve business processes, planning and organizational effectiveness.",
  },
  {
    icon: TrendingUp,
    title: "Growth",
    body: "Helping businesses develop the people and systems required for their next stage of growth.",
  },
]

export function CoreAreas() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading
          eyebrow="Our Core Areas"
          title="Four areas where we create lasting impact"
          variant="light"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => (
            <div
              key={area.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-gold/60"
            >
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-gold text-navy">
                <area.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-xl font-bold text-white">{area.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{area.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

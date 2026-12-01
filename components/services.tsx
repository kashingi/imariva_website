import { SectionHeading } from "@/components/section-heading"
import { FileCheck, UserPlus, Gauge, HeartHandshake, Network, Headset, BriefcaseBusiness, FileText } from "lucide-react"

const GROUPS = [
  {
    icon: FileCheck,
    title: "HR Foundation",
    items: [
      "HR audits",
      "HR setup",
      "HR policies",
      "Employee handbook",
      "HR documentation",
      "HR systems & processes",
      "HR compliance support",
    ],
  },
  {
    icon: UserPlus,
    title: "Talent & Recruitment",
    items: [
      "Recruitment",
      "Candidate sourcing",
      "Screening",
      "Interviewing",
      "Selection",
      "Onboarding",
      "Talent strategy",
    ],
  },
  {
    icon: Gauge,
    title: "Performance",
    items: [
      "KPIs and KRAs",
      "Performance management",
      "Appraisals",
      "Performance improvement",
      "Performance coaching",
    ],
  },
  {
    icon: HeartHandshake,
    title: "People Experience",
    items: [
      "Employee engagement",
      "Employee relations",
      "Workplace culture",
      "Conflict management",
      "Employee communication",
      "Retention",
    ],
  },
  {
    icon: Network,
    title: "Organization",
    items: [
      "Organizational structure",
      "Workforce planning",
      "Job evaluation",
      "Competency frameworks",
      "Succession planning",
      "Organizational development",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Advisory",
    items: [
      "Business plans",
      "Business proposals",
      "Business setup guidance",
      "Growth strategy",
      "Management advisory",
    ],
  },
  {
    icon: FileText,
    title: "Career Documents",
    items: [
      "CV revamp, ATS-friendly and professionally optimized",
      "Cover letters",
      "LinkedIn profile optimization",
    ],
  },
  {
    icon: Headset,
    title: "HR Partner",
    items: [
      "Outsourced HR",
      "Monthly HR advisory",
      "Recruitment support",
      "Employee relations",
      "Performance support",
      "Management advisory",
      "HR reporting",
    ],
  },
]

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading
        eyebrow="Our Services"
        title="Everything your people function needs, in one place"
        description="Practical, business-focused solutions you can scale up or down as your organization grows."
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((group) => (
          <div key={group.title} className="rounded-xl border border-border bg-card p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg bg-navy text-gold">
                <group.icon className="h-5 w-5" />
              </span>
              <h3 className="font-serif text-lg font-bold text-navy">{group.title}</h3>
            </div>
            <ul className="mt-5 space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

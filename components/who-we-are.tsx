import { SectionHeading } from "@/components/section-heading"
import { ArrowRight } from "lucide-react"

const SHIFTS = [
  { from: "Informal", to: "Structured" },
  { from: "Reactive", to: "Proactive" },
  { from: "People problems", to: "People systems" },
  { from: "Founder-dependent", to: "Organization-driven" },
  { from: "Growth", to: "Sustainable growth" },
]

export function WhoWeAre() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Who We Are"
            title="We help businesses build the people systems they need to grow"
          />
          <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              IMARIVA is a people and business advisory firm supporting startups, small businesses and growing SMEs to
              build stronger teams, better systems and sustainable organizations.
            </p>
            <p>
              We work with founders, entrepreneurs and business leaders who understand that people are one of their most
              important business assets, but may not yet have the resources or need for a full internal HR
              department.
            </p>
            <p>
              We provide practical, flexible and business-focused solutions across Human Capital, Organization, People
              and Business Advisory. Our role is not simply to provide HR advice.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-7 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">Our Purpose</p>
          <p className="mt-3 font-serif text-xl font-semibold text-navy">
            The business grows faster than its people systems.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Employees hired without clear roles. Policies created only when problems arise. Unclear performance
            expectations. Founders spending too much time managing people issues. We help businesses move:
          </p>
          <ul className="mt-6 space-y-3">
            {SHIFTS.map((shift) => (
              <li key={shift.from} className="flex items-center gap-3 text-sm">
                <span className="w-36 text-right font-medium text-muted-foreground">{shift.from}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-gold" />
                <span className="font-semibold text-navy">{shift.to}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

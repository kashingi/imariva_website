import { SectionHeading } from "@/components/section-heading"
import { Rocket, Store, LineChart, UserCog } from "lucide-react"

const AUDIENCES = [
  {
    icon: Rocket,
    title: "Startups",
    body: "Businesses building their first team and establishing their foundations.",
  },
  {
    icon: Store,
    title: "Small Businesses",
    body: "Businesses that need professional HR systems without the cost of a large HR department.",
  },
  {
    icon: LineChart,
    title: "Growing SMEs",
    body: "Businesses experiencing rapid growth, increased staffing or organizational complexity.",
  },
  {
    icon: UserCog,
    title: "Founders & Entrepreneurs",
    body: "Leaders who need practical support in managing people and building scalable systems.",
  },
]

export function WhoWeServe() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading eyebrow="Who We Serve" title="Built for businesses at every stage of growth" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((a) => (
            <div key={a.title} className="rounded-xl border border-border bg-card p-7 shadow-sm">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-gold/15 text-gold">
                <a.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold text-navy">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

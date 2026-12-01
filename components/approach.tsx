import { SectionHeading } from "@/components/section-heading"

const STEPS = [
  { n: "01", title: "Discover", body: "We understand your business, people, culture, challenges and objectives." },
  { n: "02", title: "Diagnose", body: "We identify gaps, risks, opportunities and priorities." },
  { n: "03", title: "Design", body: "We develop practical solutions suited to your business." },
  { n: "04", title: "Implement", body: "We help put the agreed systems into practice." },
  { n: "05", title: "Develop", body: "We continuously improve the systems as your organization grows." },
]

export function Approach() {
  return (
    <section id="approach" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <SectionHeading
        eyebrow="Our Approach"
        title="A clear path from informal to structured"
        description="A proven five-step method that turns people challenges into people systems your organization can rely on."
      />

      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map((step) => (
          <li
            key={step.n}
            className="group relative rounded-xl border border-border bg-card p-6 shadow-sm transition-colors hover:border-gold"
          >
            <span className="font-serif text-3xl font-bold text-gold/40 transition-colors group-hover:text-gold">
              {step.n}
            </span>
            <h3 className="mt-3 font-serif text-lg font-bold text-navy">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

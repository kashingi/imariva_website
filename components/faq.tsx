import { SectionHeading } from "@/components/section-heading"
import { FAQS } from "@/lib/services-data"

export function Faq() {
  return (
    <section id="faq" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <SectionHeading
          eyebrow="Frequently Asked Questions"
          title="Common questions about working with IMARIVA"
          description="Clear answers on who we serve, how our engagements work, and how to get started."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FAQS.map((faq) => (
            <article key={faq.question} className="rounded-xl border border-border bg-card p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-navy">{faq.question}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

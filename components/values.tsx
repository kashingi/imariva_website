import { SectionHeading } from "@/components/section-heading"
import { ShieldCheck, Wrench, Users, Lock, Award, Sprout } from "lucide-react"

const VALUES = [
  { icon: ShieldCheck, title: "Integrity", body: "We do what is right, responsible and professional." },
  { icon: Wrench, title: "Practicality", body: "We focus on solutions that can actually be implemented." },
  { icon: Users, title: "Partnership", body: "We work alongside our clients rather than advising from the sidelines." },
  { icon: Lock, title: "Confidentiality", body: "We treat client and employee information with care and discretion." },
  { icon: Award, title: "Excellence", body: "We continually improve the quality and value of our work." },
  { icon: Sprout, title: "Growth", body: "We believe people and businesses should continuously develop." },
]

export function Values() {
  return (
    <section id="values" className="bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading eyebrow="Our Values" title="The principles behind every engagement" variant="light" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-6">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-gold text-navy">
                <v.icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

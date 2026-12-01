import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-gold/50 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold">
            People, Process and Performance
          </span>

          <h1 className="mt-6 text-balance font-serif text-4xl font-bold leading-tight md:text-6xl">
            Building People.
            <span className="block text-gold">Growing Businesses.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
            IMARIVA Human Capital &amp; Business Advisory helps startups, small businesses and growing SMEs build
            stronger teams, better systems and sustainable organizations without the cost of a full internal HR
            department.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-navy transition-transform hover:-translate-y-0.5"
            >
              Start a conversation <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Explore our services
            </a>
          </div>

          <p className="mt-10 font-serif text-sm italic text-gold/90">
            Strategic People Solutions &nbsp;|&nbsp; Sustainable Growth
          </p>
        </div>
      </div>
    </section>
  )
}

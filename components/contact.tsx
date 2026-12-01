import { SectionHeading } from "@/components/section-heading"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's build stronger people systems together"
            description="Tell us where your business is today. We'll help you get to more clarity, better systems and a stronger foundation for growth."
          />

          <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Contact us</p>
            <ul className="mt-5 space-y-4">
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                  <Phone className="h-4 w-4" />
                </span>
                <div className="flex flex-col gap-1 text-sm font-medium text-navy">
                  <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Call only</span>
                  <a href="tel:+254791052314" className="hover:text-gold">+254 791 052 314</a>
                </div>
              </li>
              {[{
                label: "+254 714 861 084",
                number: "254714861084",
              }, {
                label: "+254 704 672 777",
                number: "254704672777",
              }].map(({ label, number }) => (
                <li key={number} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-navy">
                    <a href={`tel:+${number}`} className="hover:text-gold">{label}</a>
                    <a
                      href={`https://wa.me/${number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-semibold text-gold hover:text-navy"
                    >
                      WhatsApp
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                  <Mail className="h-4 w-4" />
                </span>
                <a
                  href="mailto:imarivaofficial@gmail.com"
                  className="text-sm font-medium text-navy hover:text-gold"
                >
                  imarivaofficial@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                  <MapPin className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium text-navy">Nairobi, Kenya</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="text-sm font-medium leading-relaxed text-navy">
                  <p>Monday to Friday: 8:00 AM to 5:00 PM</p>
                  <p>Saturday: 8:00 AM to 1:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <form className="rounded-xl border border-border bg-card p-7 shadow-sm" aria-label="Contact form">
          <div className="grid gap-5">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium text-navy">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
                placeholder="Jane Wanjiru"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium text-navy">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
                placeholder="you@company.co.ke"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="company" className="text-sm font-medium text-navy">
                Company
              </label>
              <input
                id="company"
                name="company"
                type="text"
                className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
                placeholder="Your business name"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium text-navy">
                How can we help?
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="resize-none rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
                placeholder="Tell us a little about your team and what you're looking for."
              />
            </div>
            <button
              type="submit"
              className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
            >
              Send message
            </button>
          </div>
        </form>
      </div>
      <a
        href="https://wa.me/254704672777"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with IMARIVA on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </section>
  )
}

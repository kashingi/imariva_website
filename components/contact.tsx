import { SectionHeading } from "@/components/section-heading"
import { ContactForm } from "@/components/contact-form"
import { SITE_CONFIG } from "@/lib/site-config"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export function Contact() {
  const callOnlyPhone = SITE_CONFIG.contact.phones[0]
  const whatsappPhones = SITE_CONFIG.contact.phones.slice(1)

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
            <address className="mt-5 not-italic">
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1 text-sm font-medium text-navy">
                    <span className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      {callOnlyPhone.note}
                    </span>
                    <a href={`tel:${callOnlyPhone.raw}`} className="hover:text-gold">
                      {callOnlyPhone.label}
                    </a>
                  </div>
                </li>
                {whatsappPhones.map((phone) => (
                  <li key={phone.raw} className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-navy">
                      <a href={`tel:${phone.raw}`} className="hover:text-gold">
                        {phone.label}
                      </a>
                      {phone.wa && (
                        <a
                          href={`https://wa.me/${phone.wa}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-gold hover:text-navy"
                        >
                          WhatsApp
                        </a>
                      )}
                    </div>
                  </li>
                ))}
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-sm font-medium text-navy hover:text-gold"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-navy text-gold">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-navy">
                    {SITE_CONFIG.location.city}, {SITE_CONFIG.location.country}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="text-sm font-medium leading-relaxed text-navy">
                    {SITE_CONFIG.contact.hours.map((entry) => (
                      <p key={entry.days}>{entry.display}</p>
                    ))}
                  </div>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <ContactForm />
      </div>
      <a
        href={`https://wa.me/${SITE_CONFIG.contact.primaryWhatsApp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with IMARIVA on WhatsApp"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </a>
    </section>
  )
}

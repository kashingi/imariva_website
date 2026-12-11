import Link from "next/link"
import { BrandLogo } from "@/components/brand-logo"
import { SITE_CONFIG } from "@/lib/site-config"

const FOOTER_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Approach", href: "/#approach" },
  { label: "Services", href: "/services" },
  { label: "Flagship Solutions", href: "/solutions" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
]

const CORE_SERVICE_LINKS = [
  { label: "HR Foundation", href: "/services/hr-foundation" },
  { label: "Talent & Recruitment", href: "/services/talent-recruitment" },
  { label: "Outsourced HR Partner", href: "/services/outsourced-hr-partner" },
  { label: "Business Advisory", href: "/services/business-advisory" },
  { label: "ATS CV Revamp", href: "/services/career-documents" },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="flex flex-col items-center gap-6 text-center">
          <BrandLogo variant="light" />

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            <span>People</span>
            <span>Process</span>
            <span>Performance</span>
          </div>

          <p className="font-serif text-lg italic text-white">{SITE_CONFIG.tagline}</p>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-gold">
                {link.label}
              </Link>
            ))}
          </nav>

          <nav
            aria-label="Key services"
            className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-white/60"
          >
            {CORE_SERVICE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-gold">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/70">
            <a
              href={SITE_CONFIG.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              TikTok: IMARIVA Human Capital
            </a>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              Instagram: IMARIVA HR &amp; Business Advisory
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <address className="not-italic">
            {SITE_CONFIG.location.city}, {SITE_CONFIG.location.country} &middot; {SITE_CONFIG.contact.email}
          </address>
        </div>
      </div>
    </footer>
  )
}

import { BrandLogo } from "@/components/brand-logo"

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

          <p className="font-serif text-lg italic text-white">Building People. Growing Businesses.</p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-white/70">
            <a
              href="https://www.tiktok.com/@imarivahumancapital"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              TikTok: IMARIVA Human Capital
            </a>
            <a
              href="https://www.instagram.com/imarivahrbusinessadvisory"
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              Instagram: IMARIVA HR &amp; Business Advisory
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} IMARIVA Human Capital &amp; Business Advisory. All rights reserved.</p>
          <p>Nairobi, Kenya · imarivaofficial@gmail.com</p>
        </div>
      </div>
    </footer>
  )
}

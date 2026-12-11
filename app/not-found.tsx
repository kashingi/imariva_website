import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: true,
  },
}

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto flex max-w-3xl flex-col items-center px-5 py-28 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">404</span>
        <h1 className="mt-3 font-serif text-3xl font-bold text-navy md:text-5xl">Page not found</h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          The page you are looking for does not exist or may have been moved. Explore our human capital services or
          return to the IMARIVA homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
          >
            Explore Services
          </Link>
          <Link
            href="/#contact"
            className="rounded-md border border-border bg-card px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-gold hover:text-gold"
          >
            Contact Us
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

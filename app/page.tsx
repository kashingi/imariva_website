import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { WhoWeAre } from "@/components/who-we-are"
import { VisionMission } from "@/components/vision-mission"
import { Approach } from "@/components/approach"
import { CoreAreas } from "@/components/core-areas"
import { Services } from "@/components/services"
import { WhoWeServe } from "@/components/who-we-serve"
import { FlagshipSolutions } from "@/components/flagship-solutions"
import { Values } from "@/components/values"
import { Faq } from "@/components/faq"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"
import { JsonLd, buildFaqSchema, buildOfferCatalogSchema } from "@/components/seo/json-ld"
import { SITE_CONFIG } from "@/lib/site-config"

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: SITE_CONFIG.url,
  },
}

export default function Page() {
  return (
    <>
      <JsonLd data={[buildOfferCatalogSchema(), buildFaqSchema()]} />
      <SiteHeader />
      <main id="main-content">
        <Hero />
        <WhoWeAre />
        <VisionMission />
        <Approach />
        <CoreAreas />
        <Services />
        <WhoWeServe />
        <FlagshipSolutions />
        <Values />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

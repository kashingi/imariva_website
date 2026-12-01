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
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WhoWeAre />
        <VisionMission />
        <Approach />
        <CoreAreas />
        <Services />
        <WhoWeServe />
        <FlagshipSolutions />
        <Values />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}

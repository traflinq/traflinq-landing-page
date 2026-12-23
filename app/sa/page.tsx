import dynamic from "next/dynamic"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AnchorScrollHandler } from "@/components/anchor-scroll-handler"

// Below-the-fold sections: code-split for faster initial load
const SelfAuditSection = dynamic(() => import("@/components/self-audit-section").then(m => ({ default: m.SelfAuditSection })))
const CarbonEsgSection = dynamic(() => import("@/components/carbon-esg-section").then(m => ({ default: m.CarbonEsgSection })))
const OperationsSection = dynamic(() => import("@/components/operations-section").then(m => ({ default: m.OperationsSection })))
const PillarsSection = dynamic(() => import("@/components/pillars-section").then(m => ({ default: m.PillarsSection })))
const TeamSection = dynamic(() => import("@/components/team-section").then(m => ({ default: m.TeamSection })))
const OperationalSuccessReports = dynamic(() => import("@/components/operational-success-reports").then(m => ({ default: m.OperationalSuccessReports })))
const PlatformSection = dynamic(() => import("@/components/platform-section").then(m => ({ default: m.PlatformSection })))
const ClienteleSection = dynamic(() => import("@/components/clientele-section").then(m => ({ default: m.ClienteleSection })))
const CTASection = dynamic(() => import("@/components/cta-section").then(m => ({ default: m.CTASection })))
const Footer = dynamic(() => import("@/components/footer").then(m => ({ default: m.Footer })))

export default function SaudiLanding() {
  return (
    <main className="min-h-screen overflow-x-clip bg-surface">
      <AnchorScrollHandler />
      <Navbar />
      <HeroSection />
      <OperationsSection />
      <PillarsSection />
      <SelfAuditSection />
      <CarbonEsgSection />
      <TeamSection />
      <OperationalSuccessReports />
      {/* <ClienteleSection /> */}
      {/* <PlatformSection /> */}
      <CTASection />
      <Footer />
    </main>
  )
}


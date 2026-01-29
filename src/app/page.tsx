import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesEntry } from "@/components/sections/ServicesEntry";
import { EmergencyBar } from "@/components/sections/EmergencyBar";
import { CompetenceSection } from "@/components/sections/CompetenceSection";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Testimonials } from "@/components/sections/Testimonials";
import { PracticeLocation } from "@/components/sections/PracticeLocation";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { siteContent } from "@/content/site";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: siteContent.name,
  description: siteContent.description,
};



export default function Home() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-1 selection:bg-secondary selection:text-white">
        <Hero />
        <TrustSection />
        <ServicesEntry />
        <EmergencyBar />
        <CompetenceSection />
        <TeamPreview />
        <ProcessSteps />
        <Testimonials />
        <PracticeLocation />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

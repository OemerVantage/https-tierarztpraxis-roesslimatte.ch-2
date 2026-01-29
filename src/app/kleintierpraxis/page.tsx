
import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { Metadata } from "next";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { FinalCTA } from "@/components/sections/FinalCTA";

// New specialized components
import { AnimalGrid } from "@/components/sections/AnimalGrid";
import { KleintiereServices } from "@/components/sections/KleintiereServices";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { TeamFeature } from "@/components/sections/TeamFeature";

export const metadata: Metadata = {
    title: "Kleintierpraxis | Tierarztpraxis Rösslimate",
    description: siteContent.pages.kleintiere.intro.text,
};

export default function KleintierpraxisPage() {
    const { kleintiere } = siteContent.pages;

    return (
        <div className="flex min-h-screen flex-col font-sans">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Kleintierpraxis"
                    subtitle="Umfassende medizinische Versorgung für Ihre Lieblinge"
                    imageSrc="/hero-dog.png"
                    imageAlt="Hund in der Praxis"
                />

                {/* 1. Intro */}
                <ContentSection className="text-center pb-12">
                    <div className="max-w-3xl mx-auto">
                        <Heading level={1} className="mb-6">{kleintiere.intro.title}</Heading>
                        <Text size="lead" variant="muted">
                            {kleintiere.intro.text}
                        </Text>
                    </div>
                </ContentSection>

                {/* 2. Patients */}
                <AnimalGrid />

                {/* 3. Services */}
                <KleintiereServices />

                {/* 4. Process (Reusing ProcessSteps but it might need title override if component supports it, otherwise it defaults to 'Ein entspannter Besuch' which matches requirement) */}
                <ProcessSteps />

                {/* 5. Team */}
                <TeamFeature
                    title={kleintiere.team.title}
                    text={kleintiere.team.text}
                />

                {/* 6. CTA */}
                <FinalCTA />
            </main>
            <Footer />
        </div>
    );
}

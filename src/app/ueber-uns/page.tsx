import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { Metadata } from "next";
import { ContentSection } from "@/components/ui/ContentSection";
import { ContentSplit } from "@/components/sections/ContentSplit";
import { FeatureGrid } from "@/components/sections/FeatureGrid";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Button } from "@/components/ui/button";
import { Eye, Target } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
    title: "Über uns | Tierarztpraxis Rösslimate",
    description: siteContent.pages.ueberUns.philosophy.text,
};

// Placeholder Team Data
const teamMembers = [
    { name: "Dr. med. vet. Anna Müller", role: "Leitende Tierärztin", specialty: "Kleintiere und Chirurgie" },
    { name: "Dr. med. vet. Thomas Berger", role: "Tierarzt", specialty: "Grosstiere und Bestandesbetreuung" },
    { name: "Sarah Weber", role: "TPA", specialty: "Praxismanagement" },
    { name: "Lena Schmid", role: "TPA", specialty: "OP-Assistenz" },
    // Add more placeholders visually
];

export default function UeberUnsPage() {
    const { ueberUns } = siteContent.pages;

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Über uns"
                    subtitle="Das Team der Tierarztpraxis Rösslimate"
                    imageSrc="/hero-team.jpg" // Placeholder
                    imageAlt="Das Team"
                />

                {/* 1. Philosophy */}
                <ContentSection size="lg" className="text-center">
                    <div className="max-w-3xl mx-auto">
                        <span className="text-primary font-bold tracking-wider uppercase text-sm mb-4 block">Unsere Philosophie</span>
                        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8 text-foreground">
                            {ueberUns.philosophy.title}
                        </h2>
                        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                            {ueberUns.philosophy.text}
                        </p>
                    </div>
                </ContentSection>

                {/* 2. Vision und Mission */}
                <ContentSection background="muted">
                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <PremiumCard className="p-8 text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Eye className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">{ueberUns.vision.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{ueberUns.vision.text}</p>
                        </PremiumCard>
                        <PremiumCard className="p-8 text-center">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Target className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="font-serif text-2xl font-bold mb-4">{ueberUns.mission.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{ueberUns.mission.text}</p>
                        </PremiumCard>
                    </div>
                </ContentSection>

                {/* 3. Team */}
                <ContentSection>
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Unser Team</h2>
                        <p className="text-muted-foreground">Kompetenz und Herzblut für Ihr Tier</p>
                    </div>
                    <TeamGrid members={teamMembers} />
                </ContentSection>

                {/* 3. History und Story */}
                <ContentSection>
                    <ContentSplit
                        title={ueberUns.history.title}
                        text={ueberUns.history.text}
                        imageSrc="/praxis-history.jpg" // Placeholder
                        imageAlt="Geschichte der Praxis"
                        reverse={true}
                    />
                </ContentSection>

                {/* 4. USP / Why Us */}
                <ContentSection background="white">
                    <FeatureGrid
                        title={ueberUns.usp.title}
                        features={ueberUns.usp.items}
                    />
                </ContentSection>

                {/* 5. Usage / Insights (Gallery) */}
                <ContentSection background="muted" className="overflow-hidden">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-96">
                        <div className="relative rounded-2xl overflow-hidden md:col-span-2 md:row-span-2 bg-gray-200">
                            {/* Placeholder generic image */}
                            <Image src="/gallery-1.jpg" alt="Praxiseinblick" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="relative rounded-2xl overflow-hidden bg-gray-200">
                            <Image src="/gallery-2.jpg" alt="Praxiseinblick" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="relative rounded-2xl overflow-hidden bg-gray-200">
                            <Image src="/gallery-3.jpg" alt="Praxiseinblick" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                        <div className="relative rounded-2xl overflow-hidden md:col-span-2 bg-gray-200">
                            <Image src="/gallery-4.jpg" alt="Praxiseinblick" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                        </div>
                    </div>
                </ContentSection>

                {/* 6. CTA / Location */}
                <ContentSection className="text-center">
                    <h2 className="text-3xl font-serif font-bold mb-8">Besuchen Sie uns in Aarberg</h2>
                    <Link href="/kontakt">
                        <Button size="lg" className="rounded-full px-8">Standort und Öffnungszeiten</Button>
                    </Link>
                </ContentSection>
            </main>
            <Footer />
        </div>
    );
}

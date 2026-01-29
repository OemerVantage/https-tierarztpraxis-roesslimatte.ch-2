import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { Metadata } from "next";
import { PremiumSection } from "@/components/sections/premium/PremiumSection";
import { PremiumCard } from "@/components/sections/premium/PremiumCard";
import { ImageTextSplit } from "@/components/sections/premium/ImageTextSplit";
import { CTASection } from "@/components/sections/premium/CTASection";
import { ContentBlock } from "@/components/sections/premium/ContentBlock";
import {
    Stethoscope,
    Truck,
    Syringe,
    ShieldCheck,
    Clock,
    Activity,
    Microscope,
    HeartHandshake
} from "lucide-react";

export const metadata: Metadata = {
    title: "Nutztiere und Pferde | Tierarztpraxis Rösslimate",
    description: siteContent.pages.nutztiere.intro.text,
};

export default function GrossTierpraxisPage() {
    const { nutztiere } = siteContent.pages;

    // Mapping icons for services
    const serviceIcons = [
        Stethoscope,
        ShieldCheck,
        Activity,
        Microscope,
        Syringe, // Lahmheit fallback
        Microscope, // Labor
        HeartHandshake // Beratung
    ];

    // Animal Category Data with Images (Using Icons for now as images aren't ready)
    const animalCategories = [
        { name: "Rinder und Kälber", icon: "Cow" },
        { name: "Pferde", icon: "Horse" },
        { name: "Schweine", icon: "Pig" },
        { name: "Schafe und Ziegen", icon: "Sheep" },
        { name: "Neuweltkameliden", icon: "Llama" },
    ];

    return (
        <div className="flex min-h-screen flex-col font-sans">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Nutztiere und Pferde"
                    subtitle="Tierärztliche Kompetenz für Ihren Betrieb"
                    imageSrc="/hero-cow.png"
                    imageAlt="Gross-Tierpraxis"
                    align="center"
                />

                {/* 1. Intro Section - Storytelling */}
                <PremiumSection bg="white" spacing="lg">
                    <ImageTextSplit
                        title={nutztiere.intro.title}
                        text={nutztiere.intro.text}
                        imageSrc="/hero-cow.png"
                        imageAlt="Tierarzt im Stall"
                        imageAspect="portrait"
                    >
                        <div className="mt-8 flex gap-4">
                            <div className="flex items-center gap-3 text-primary font-medium">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Truck className="w-5 h-5" />
                                </div>
                                Mobile Praxis
                            </div>
                            <div className="flex items-center gap-3 text-primary font-medium">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Clock className="w-5 h-5" />
                                </div>
                                24h verfügbar
                            </div>
                        </div>
                    </ImageTextSplit>
                </PremiumSection>

                {/* 2. Unsere Patienten - Illustrated Cards */}
                <PremiumSection bg="sand" spacing="default" pattern>
                    <ContentBlock
                        title="Unsere Patienten"
                        subtitle="Versorgung"
                        align="center"
                        className="mb-16"
                        withLine
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {nutztiere.categories.map((cat, idx) => (
                            <PremiumCard
                                key={idx}
                                title={cat}
                                className="text-center items-center justify-center min-h-[180px] bg-white hover:bg-white"
                                accentColor="secondary"
                                // Icon logic would ideally be fully dynamic here, using simple text for now
                                description="Medizinische Betreuung"
                            />
                        ))}
                    </div>
                </PremiumSection>

                {/* 3. Services - Medical Competence Grid */}
                <PremiumSection bg="white" spacing="lg">
                    <ContentBlock
                        title="Leistungsangebot"
                        subtitle="Medizinische Kompetenz"
                        text="Von der Einzeltierbehandlung bis zur strategischen Bestandesbetreuung."
                        align="left"
                        className="mb-16"
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {nutztiere.services.map((service, idx) => {
                            const Icon = serviceIcons[idx % serviceIcons.length];
                            return (
                                <PremiumCard
                                    key={idx}
                                    title={service.title}
                                    description={service.description}
                                    icon={Icon}
                                    accentColor="primary"
                                />
                            );
                        })}
                    </div>
                </PremiumSection>

                {/* 4. Field Work - Visual Block */}
                <PremiumSection bg="brand-light" spacing="default">
                    <ImageTextSplit
                        title={nutztiere.workflow.title}
                        text={nutztiere.workflow.text}
                        imageSrc="/hero-combined.png"
                        imageAlt="Mobile Tierarztpraxis"
                        reverse
                        imageAspect="landscape"
                    />
                </PremiumSection>

                <PremiumSection bg="sand" spacing="default">
                    <div className="grid md:grid-cols-3 gap-12 text-center">
                        {nutztiere.values.items.map((item, idx) => {
                            const icons = [ShieldCheck, Clock, Activity];
                            const Icon = icons[idx % icons.length];
                            return (
                                <div key={idx} className="flex flex-col items-center">
                                    <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center text-primary mb-6">
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="font-serif font-bold text-2xl mb-4">{item.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </PremiumSection>

                {/* 6. Emotional CTA */}
                <CTASection
                    title="Wir sind für Ihren Betrieb da."
                    subtitle="Kompetent. Persönlich. Rund um die Uhr."
                    buttonPrimary={{ text: "Jetzt Anrufen", href: `tel:${siteContent.contact.phone.replace(/\s/g, "")}` }}
                    buttonSecondary={{ text: "Kontakt aufnehmen", href: "/kontakt" }}
                    imageSrc="/hero-cow.png"
                />
            </main>
            <Footer />
        </div>
    );
}

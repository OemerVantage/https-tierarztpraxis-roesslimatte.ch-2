import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { Metadata } from "next";
import { ContentSection } from "@/components/ui/ContentSection";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { EmergencyContact } from "@/components/sections/EmergencyContact";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { AlertCircle, Car, MapPin } from "lucide-react";

export const metadata: Metadata = {
    title: "Notfall | Tierarztpraxis Rösslimate",
    description: "24h Notfalldienst für Kleintiere, Nutztiere und Pferde in Aarberg.",
};

export default function NotfallPage() {
    const { notfall } = siteContent.pages;

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Notfall"
                    subtitle="24h Bereitschaftsdienst für Ihr Tier"
                    imageSrc="/hero-emergency.jpg" // Placeholder
                    imageAlt="Notfall"
                />

                {/* 1. Emergency Intro */}
                <ContentSection className="relative z-10 -mt-20 pb-0 text-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-3xl font-bold mb-4">{notfall.intro.title}</h2>
                        <p className="text-xl text-muted-foreground">{notfall.intro.text}</p>
                    </div>
                </ContentSection>

                {/* 2. Emergency Contact */}
                <ContentSection>
                    <EmergencyContact />
                </ContentSection>

                {/* 3. Steps */}
                <ContentSection background="muted">
                    <ProcessSteps
                        title="Verhalten im Notfall"
                        steps={notfall.steps.map(s => ({ title: s.title, description: s.text }))}
                    />
                </ContentSection>

                {/* 4. Symptoms List "When is it an emergency" */}
                <ContentSection>
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl font-serif font-bold text-center mb-12">Wann ist es ein Notfall?</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {notfall.symptoms.map((symptom, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-destructive/5 border border-destructive/10">
                                    <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                                    <span className="font-medium text-foreground">{symptom}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-center mt-8 text-muted-foreground italic">
                            Im Zweifel rufen Sie uns bitte immer an. Lieber einmal zu viel als zu wenig.
                        </p>
                    </div>
                </ContentSection>

                {/* 5. Transport Info */}
                <ContentSection background="muted">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                            <Car className="w-8 h-8 text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold mb-4">{notfall.transport.title}</h2>
                        <p className="text-lg text-muted-foreground mb-8">
                            {notfall.transport.text}
                        </p>
                        <div className="bg-white p-6 rounded-xl inline-flex flex-col items-center border shadow-sm">
                            <div className="flex items-center gap-2 mb-2 font-bold text-lg">
                                <MapPin className="w-5 h-5 text-primary" />
                                Tierarztpraxis Rösslimate
                            </div>
                            <span className="text-muted-foreground">{siteContent.contact.address.street}, {siteContent.contact.address.city}</span>
                        </div>
                    </div>
                </ContentSection>
            </main>
            <Footer />
        </div>
    );
}

import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { siteContent } from "@/content/site";
import { Metadata } from "next";
import { ContentSection } from "@/components/ui/ContentSection";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Car, Calendar, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
    title: "Kontakt | Tierarztpraxis Rösslimate",
    description: "Kontakt, Standort und Öffnungszeiten Ihrer Tierarztpraxis in Aarberg.",
};

export default function KontaktPage() {
    const { contact } = siteContent;

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Kontakt"
                    subtitle="Wir sind für Sie da"
                    imageSrc="/hero-contact.jpg" // Placeholder
                    imageAlt="Rezeption"
                />

                {/* 1. Contact Overview Cards */}
                <ContentSection className="pb-0">
                    <div className="grid md:grid-cols-3 gap-6 -mt-24 relative z-10">
                        <PremiumCard className="text-center p-6 border-t-4 border-t-primary shadow-lg">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Telefon</h3>
                            <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="text-xl font-bold hover:text-primary transition-colors block mb-1">
                                {contact.phone}
                            </a>
                            <p className="text-sm text-muted-foreground">Rufen Sie uns an.</p>
                        </PremiumCard>

                        <PremiumCard className="text-center p-6 border-t-4 border-t-primary shadow-lg">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Standort</h3>
                            <p className="text-lg leading-snug mb-2">
                                {contact.address.street}<br />
                                {contact.address.city}
                            </p>
                            <a href={contact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline font-medium">
                                In Google Maps öffnen
                            </a>
                        </PremiumCard>

                        <PremiumCard className="text-center p-6 border-t-4 border-t-primary shadow-lg">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-lg mb-2">Email</h3>
                            <a href={`mailto:${contact.email}`} className="text-xl font-bold hover:text-primary transition-colors block mb-1">
                                {contact.email}
                            </a>
                            <p className="text-sm text-muted-foreground">Für schriftliche Anfragen.</p>
                        </PremiumCard>
                    </div>
                </ContentSection>

                <ContentSection>
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
                        {/* 3. Opening Hours */}
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-8 flex items-center gap-3">
                                <Clock className="w-8 h-8 text-primary" />
                                Öffnungszeiten
                            </h2>
                            <div className="space-y-6">
                                <div className="flex justify-between items-center border-b pb-4">
                                    <span className="font-medium text-lg">Montag – Freitag</span>
                                    <span className="text-right">{contact.openingHours.weekdays}</span>
                                </div>
                                <div className="flex justify-between items-center border-b pb-4">
                                    <span className="font-medium text-lg">Samstag</span>
                                    <span className="text-right">{contact.openingHours.saturday}</span>
                                </div>
                            </div>

                            {/* Emergency Info */}
                            <div className="mt-8 bg-destructive/5 text-destructive p-6 rounded-xl border border-destructive/20 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                                <AlertCircle className="w-8 h-8 shrink-0" />
                                <div>
                                    <h3 className="font-bold text-lg">Notfall ausserhalb der Öffnungszeiten</h3>
                                    <p className="mb-2">Wählen Sie unsere Nummer für den 24h Notfalldienst.</p>
                                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="font-black text-xl hover:underline">
                                        {contact.phone}
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* 5. Directions und Parking */}
                        <div>
                            <h2 className="text-3xl font-serif font-bold mb-8 flex items-center gap-3">
                                <Car className="w-8 h-8 text-primary" />
                                Anfahrt und Parken
                            </h2>
                            <div className="prose text-muted-foreground mb-8">
                                <p>
                                    Unsere Praxis befindet sich zentral in Aarberg und ist gut erreichbar.
                                </p>
                                <ul className="list-disc pl-5 space-y-2">
                                    <li><strong>Auto:</strong> Fahren Sie Richtung Zentrum. Eigene Parkplätze finden Sie direkt vor dem Praxiseingang.</li>
                                    <li><strong>ÖV:</strong> Vom Bahnhof Aarberg sind es ca. 10 Gehminuten bis zu uns.</li>
                                    <li><strong>Barrierefreiheit:</strong> Der Zugang zur Praxis ist ebenerdig und rollstuhlgerecht.</li>
                                </ul>
                            </div>
                            <Button className="w-full sm:w-auto" variant="outline" asChild>
                                <a href={contact.googleMapsLink} target="_blank" rel="noopener noreferrer">
                                    Route planen
                                </a>
                            </Button>
                        </div>
                    </div>
                </ContentSection>

                {/* 4. Contact Options / Map Visual */}
                <ContentSection background="white" className="pt-0">
                    <div className="bg-muted w-full h-96 rounded-2xl flex items-center justify-center text-muted-foreground relative overflow-hidden">
                        {/* Placeholder for map iframe */}
                        <div className="absolute inset-0 bg-secondary/10 flex flex-col items-center justify-center">
                            <MapPin className="w-12 h-12 mb-2 opacity-50" />
                            <span className="font-bold">Interaktive Karte wird geladen...</span>
                            <span className="text-sm">(Google Maps Integration)</span>
                        </div>
                    </div>
                </ContentSection>

                {/* Final CTA */}
                <ContentSection className="bg-[#4a5d4e] text-white text-center py-16">
                    <div className="max-w-2xl mx-auto">
                        <h2 className="text-3xl font-serif font-bold mb-6">Wir freuen uns auf Sie und Ihr Tier.</h2>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Button size="lg" className="bg-[#e87c48] hover:bg-[#d66c38] text-white border-none">
                                <Calendar className="mr-2 w-4 h-4" /> Termin anfragen
                            </Button>
                            <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                                <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-[#4a5d4e]">
                                    <Phone className="mr-2 w-4 h-4" /> Anrufen
                                </Button>
                            </a>
                        </div>
                    </div>
                </ContentSection>

            </main>
            <Footer />
        </div>
    );
}

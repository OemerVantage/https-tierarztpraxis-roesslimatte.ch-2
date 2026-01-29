import { PageHeader } from "@/components/layout/PageHeader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, PawPrint, Truck } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Leistungen | Tierarztpraxis Rösslimate",
    description: "Unsere tiermedizinischen Leistungen für Kleintiere, Nutztiere und Pferde im Überblick.",
};

export default function LeistungenPage() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                <PageHeader
                    title="Unsere Leistungen"
                    subtitle="Kompetenz für Gross- und Kleintiere"
                    imageSrc="/hero-dog.png"
                    imageAlt="Leistungen"
                />

                <section className="py-20 bg-background">
                    <div className="container mx-auto px-4">

                        <div className="grid md:grid-cols-2 gap-8 mb-20">
                            {/* Card 1: Kleintiere */}
                            <div className="group border rounded-2xl p-8 hover:shadow-lg transition-all hover:border-primary/50 bg-muted/20">
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                                    <PawPrint className="w-6 h-6" />
                                </div>
                                <h2 className="font-serif text-3xl font-bold mb-4">Kleintierpraxis</h2>
                                <p className="text-muted-foreground mb-8 leading-relaxed">
                                    In unserer modern eingerichteten Kleintierpraxis bieten wir das volle Spektrum der tiermedizinischen Grundversorgung an.
                                </p>
                                <ul className="space-y-2 mb-8 text-black/80 font-medium">
                                    <li>• Vorsorge und Impfungen</li>
                                    <li>• Chirurgie und Zahnmedizin</li>
                                    <li>• Labor und Bildgebung</li>
                                </ul>
                                <Link href="/kleintierpraxis">
                                    <Button variant="outline" className="w-full">Mehr Details <ArrowRight className="ml-2 w-4 h-4" /></Button>
                                </Link>
                            </div>

                            {/* Card 2: Grosstiere */}
                            <div className="group border rounded-2xl p-8 hover:shadow-lg transition-all hover:border-primary/50 bg-muted/20">
                                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                                    <Truck className="w-6 h-6" />
                                </div>
                                <h2 className="font-serif text-3xl font-bold mb-4">Nutztiere und Pferde</h2>
                                <p className="text-muted-foreground mb-8 leading-relaxed">
                                    Unser ambulantes Team betreut Ihre Bestände direkt im Stall. Wir legen Wert auf Wirtschaftlichkeit und Tierwohl.
                                </p>
                                <ul className="space-y-2 mb-8 text-black/80 font-medium">
                                    <li>• Bestandesmedizin Rind und Schwein</li>
                                    <li>• Gynäkologie und Eutergesundheit</li>
                                    <li>• Einzeltierbehandlung</li>
                                </ul>
                                <Link href="/gross-tierpraxis">
                                    <Button variant="outline" className="w-full">Mehr Details <ArrowRight className="ml-2 w-4 h-4" /></Button>
                                </Link>
                            </div>
                        </div>

                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

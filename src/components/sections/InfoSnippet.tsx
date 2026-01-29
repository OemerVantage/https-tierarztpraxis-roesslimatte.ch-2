import { MapPin, Clock } from "lucide-react";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function InfoSnippet() {
    return (
        <section className="py-24 bg-[#fdfaf7] border-t border-[#f2efe9]">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

                    {/* Text Content */}
                    <div className="flex flex-col">
                        <span className="text-[#e87c48] font-bold tracking-wider uppercase text-sm mb-3 block">Standort</span>
                        <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6 text-[#1c2e2a]">
                            {siteContent.sections.location.title}
                        </h2>
                        <p className="text-[#4a5d4e] text-lg mb-10">
                            {siteContent.sections.location.text}
                        </p>

                        <div className="space-y-8 mb-10">
                            <div className="flex gap-4">
                                <div className="mt-1 h-12 w-12 bg-white border border-[#e6e2d8] rounded-full flex items-center justify-center text-[#4a5d4e] shrink-0 shadow-sm">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-[#1c2e2a] mb-1">Adresse</h3>
                                    <p className="text-[#6b7280]">
                                        {siteContent.name}<br />
                                        {siteContent.contact.address.street}<br />
                                        {siteContent.contact.address.city}
                                    </p>
                                    <a href={siteContent.contact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-[#e87c48] font-medium hover:underline mt-2 inline-block">
                                        Route planen &rarr;
                                    </a>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="mt-1 h-12 w-12 bg-white border border-[#e6e2d8] rounded-full flex items-center justify-center text-[#4a5d4e] shrink-0 shadow-sm">
                                    <Clock className="h-5 w-5" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-[#1c2e2a] mb-1">Öffnungszeiten</h3>
                                    <div className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-1 text-[#6b7280]">
                                        <span>Mo - Fr</span>
                                        <span className="text-right tabular-nums">08:00 - 12:00</span>
                                        <span></span>
                                        <span className="text-right tabular-nums">13:30 - 18:00</span>
                                        <span className="mt-1">Samstag</span>
                                        <span className="text-right mt-1 tabular-nums">08:00 - 12:00</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link href={siteContent.nav.find(n => n.label === "Kontakt")?.href || "/kontakt"}>
                            <Button variant="outline" className="border-[#4a5d4e] text-[#4a5d4e] hover:bg-[#4a5d4e] hover:text-white rounded-full px-8 h-12 text-base transition-all">
                                {siteContent.sections.location.cta}
                            </Button>
                        </Link>
                    </div>

                    {/* Image / Map Placeholder */}
                    <div className="relative h-[500px] w-full bg-[#f2efe9] rounded-2xl overflow-hidden shadow-md border border-[#e6e2d8] flex items-center justify-center group">
                        <div className="text-muted-foreground font-medium flex flex-col items-center">
                            <span className="text-4xl mb-4 opacity-20">Praxisbild</span>
                            <span className="text-sm opacity-50 uppercase tracking-widest">Aussenansicht / Empfang</span>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

import Link from "next/link";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Phone, AlertCircle } from "lucide-react";

export function EmergencySection() {
    return (
        <section className="py-20 bg-muted/50">
            <div className="container mx-auto px-4">
                <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-red-100 flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="flex items-start gap-6">
                        <div className="hidden sm:flex h-16 w-16 bg-red-50 rounded-full items-center justify-center text-red-600 shrink-0">
                            <AlertCircle className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Notfall?</h2>
                            <p className="text-muted-foreground text-lg mb-1">
                                Wir sind für Sie da – rund um die Uhr, 365 Tage im Jahr.
                            </p>
                            <p className="text-sm text-red-600 font-medium bg-red-50 inline-block px-2 py-1 rounded">
                                Bitte kündigen Sie Ihren Besuch telefonisch an.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto">
                        <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Notfallnummer</span>
                        <a href={`tel:${siteContent.contact.phone.replace(/\s/g, "")}`} className="font-serif text-4xl md:text-5xl font-bold text-primary hover:text-secondary transition-colors">
                            {siteContent.contact.phone}
                        </a>
                        <Link href={siteContent.links.emergency}>
                            <Button variant="link" className="text-muted-foreground hover:text-primary mt-2">
                                Mehr zum Notfalldienst &rarr;
                            </Button>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}

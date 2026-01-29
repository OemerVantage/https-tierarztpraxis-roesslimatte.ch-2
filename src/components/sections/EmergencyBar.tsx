import { siteContent } from "@/content/site";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { Phone, Clock } from "lucide-react";

export function EmergencyBar() {
    return (
        <ContentSection background="primary" className="py-12 md:py-16">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                <div>
                    <div className="flex items-center justify-center md:justify-start gap-3 mb-3 text-secondary">
                        <Clock className="w-5 h-5" />
                        <span className="font-bold tracking-wide uppercase text-sm text-[#d4a373]">24h Notfalldienst</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold !text-white mb-3">Notfall?</h2>
                    <p className="text-white/90 text-lg">
                        Wir sind rund um die Uhr für Sie und Ihr Tier da.
                    </p>
                </div>

                <a href={`tel:${siteContent.contact.phone.replace(/ /g, '')}`} className="group relative inline-flex items-center gap-4 bg-white text-primary px-8 py-4 rounded-full font-bold text-xl hover:bg-secondary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-full bg-primary/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
                        <Phone className="w-5 h-5" />
                    </div>
                    {siteContent.contact.phone}
                </a>
            </div>
        </ContentSection>
    );
}

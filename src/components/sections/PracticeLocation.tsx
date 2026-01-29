
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { siteContent } from "@/content/site";
import { MapPin, Clock } from "lucide-react";

export function PracticeLocation() {
    const { location } = siteContent.sections;
    return (
        <ContentSection background="primary" className="py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                {/* Info Column */}
                <div className="order-2 lg:order-1">
                    <Heading level={2} className="mb-6 !text-white">{location.title}</Heading>
                    <Text className="mb-10 text-lg !text-white">
                        {location.text}
                    </Text>

                    <div className="space-y-8">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 backdrop-blur-sm">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1 !text-white">Adresse</h3>
                                <p className="!text-white leading-relaxed font-medium">
                                    {siteContent.contact.address.street}<br />
                                    {siteContent.contact.address.city}
                                </p>
                                <a href={siteContent.contact.googleMapsLink} target="_blank" rel="noopener noreferrer" className="text-secondary font-medium hover:text-white mt-2 inline-block transition-colors">
                                    Auf Google Maps anzeigen &rarr;
                                </a>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white shrink-0 backdrop-blur-sm">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1 !text-white">Öffnungszeiten</h3>
                                <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 !text-white font-medium">
                                    <span className="font-medium">Mo - Fr</span>
                                    <span>07:30 – 12:00</span>
                                    <span></span>
                                    <span>14:00 – 18:00</span>
                                    <span className="font-medium mt-1">Samstag</span>
                                    <span className="mt-1">08:00 – 12:00</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Visual / Map Column */}
                <div className="order-1 lg:order-2 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl relative bg-muted group border border-white/10">
                    {/* Placeholder for Map or Building Image */}
                    <div className="absolute inset-0 bg-[url('/img/praxis-aussen.jpg')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                        <span className="bg-white/90 backdrop-blur px-6 py-3 rounded-full font-bold shadow-lg text-primary">Karte laden</span>
                    </div>
                </div>
            </div>
        </ContentSection>
    );
}

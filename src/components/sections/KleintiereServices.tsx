import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { siteContent } from "@/content/site";
import { Plus } from "lucide-react";

export function KleintiereServices() {
    const { services } = siteContent.pages.kleintiere;

    return (
        <ContentSection>
            <div className="max-w-3xl mx-auto text-center mb-16">
                <Heading level={2} className="mb-6">Medizinische Kompetenz</Heading>
                <Text variant="muted" size="lead">
                    Von der Vorsorge bis zur Chirurgie – wir bieten das gesamte Spektrum der modernen Kleintiermedizin.
                </Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, idx) => (
                    <PremiumCard key={idx} className="group p-6 border-l-4 border-l-transparent hover:border-l-primary transition-all">
                        <div className="mb-4 text-primary opacity-50 bg-primary/5 w-10 h-10 rounded-lg flex items-center justify-center group-hover:opacity-100 group-hover:bg-primary/10 transition-all">
                            <Plus className="w-6 h-6" />
                        </div>
                        <h3 className="font-serif text-xl font-bold mb-3">{service.title}</h3>
                        <Text size="sm" variant="muted">{service.description}</Text>
                    </PremiumCard>
                ))}
            </div>
        </ContentSection>
    );
}

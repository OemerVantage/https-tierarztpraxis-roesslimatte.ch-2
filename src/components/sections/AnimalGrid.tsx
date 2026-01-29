import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { siteContent } from "@/content/site";
import { Dog, Cat, Rabbit, Rat, Bird, PawPrint, Mouse } from "lucide-react";

export function AnimalGrid() {
    const { animals } = siteContent.pages.kleintiere;

    const icons: Record<string, any> = {
        Dog, Cat, Rabbit, Rat, Bird, Mouse, PawPrint
    };

    return (
        <ContentSection background="muted">
            <div className="text-center mb-16 max-w-2xl mx-auto">
                <Heading level={2} className="mb-4">Unsere Patienten</Heading>
                <Text variant="muted" className="text-center">Wir behandeln alle Ihre Lieblinge mit Sorgfalt und Kompetenz.</Text>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {animals.map((animal, idx) => {
                    // Simple icon matching logic based on name or index if exact match fails
                    let Icon = PawPrint;
                    if (animal.icon && icons[animal.icon]) {
                        Icon = icons[animal.icon];
                    }

                    return (
                        <PremiumCard key={idx} variant="feature" className="flex flex-col items-center justify-center py-10 text-center hover:scale-105 transition-transform">
                            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                                <Icon className="w-8 h-8" />
                            </div>
                            <h3 className="font-serif text-lg font-bold">{animal.name}</h3>
                        </PremiumCard>
                    );
                })}
            </div>
        </ContentSection>
    );
}

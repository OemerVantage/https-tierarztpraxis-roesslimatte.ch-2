import { siteContent } from "@/content/site";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Stethoscope, Syringe, Activity, HeartPulse, Baby, ClipboardCheck, Microscope } from "lucide-react";

export function CompetenceSection() {
    // Map services to icons manually or generically
    // Using a simple mapping strategy based on keywords or index
    const icons = [Stethoscope, Microscope, Activity, HeartPulse, ClipboardCheck, Baby, Syringe];

    return (
        <ContentSection>
            <div className="text-center max-w-3xl mx-auto mb-16">
                <Heading level={2} className="mb-6">Medizinische Kompetenz</Heading>
                <Text variant="muted" size="lead">
                    Umfassende Diagnostik und Behandlung unter einem Dach.
                </Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {siteContent.sections.servicesOverview.map((service, index) => {
                    const Icon = icons[index % icons.length];
                    return (
                        <PremiumCard key={index} className="h-full p-6 hover:shadow-md transition-all group">
                            <div className="mb-6 inline-block p-4 rounded-xl bg-accent/50 group-hover:bg-accent transition-colors">
                                <Icon className="w-8 h-8 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 font-serif text-foreground">{service.title}</h3>
                            <Text variant="muted" className="text-sm leading-relaxed">
                                {service.description}
                            </Text>
                        </PremiumCard>
                    )
                })}
            </div>
        </ContentSection>
    );
}

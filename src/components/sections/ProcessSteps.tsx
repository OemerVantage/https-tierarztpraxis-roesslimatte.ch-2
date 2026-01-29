import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { siteContent } from "@/content/site";

interface ProcessStepsProps {
    title?: string;
    steps?: { title: string; description: string }[];
}

export function ProcessSteps({ title = "Ihr Besuch bei uns", steps }: ProcessStepsProps) {
    // Default to Kleintiere steps if not provided
    const displaySteps = steps || siteContent.pages.kleintiere.process.steps;

    return (
        <ContentSection className="py-24">
            <div className="text-center mb-16">
                <Heading level={2} className="mb-4">{title}</Heading>
                <Text variant="muted" className="mx-auto">
                    So einfach und entspannt läuft Ihr Termin in der Rösslimate ab.
                </Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative max-w-6xl mx-auto">
                {/* Connector Line - positioned to span between step circles only */}
                <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-muted z-0"></div>

                {displaySteps.map((step, index) => (
                    <div key={index} className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-12 h-12 rounded-full bg-white border-4 border-muted flex items-center justify-center font-bold text-primary mb-6 shadow-sm">
                            {index + 1}
                        </div>
                        <h3 className="font-serif text-lg font-bold mb-2">{step.title}</h3>
                        <p className="text-sm text-muted-foreground px-2">{step.description}</p>
                    </div>
                ))}
            </div>
        </ContentSection>
    );
}

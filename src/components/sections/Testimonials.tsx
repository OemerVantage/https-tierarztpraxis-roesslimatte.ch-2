import { ContentSection } from "@/components/ui/ContentSection";
import { Heading } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Star } from "lucide-react";

export function Testimonials() {
    // Placeholders as requested
    const testimonials = [
        { name: "Anna Müller", text: "Wir fühlen uns mit unserem Hund Rocky sehr gut aufgehoben. Das ganze Team ist unglaublich einfühlsam.", role: "Hundehalterin" },
        { name: "Hans Gerber", text: "Kompetente Beratung für unsere Milchviehherde. Die Zusammenarbeit klappt hervorragend.", role: "Landwirt" },
        { name: "Sarah Jäggi", text: "Tolle Praxis, moderne Ausstattung und sehr freundliche Atmosphäre. Danke für die schnelle Hilfe!", role: "Katzenhalterin" },
    ];

    return (
        <ContentSection background="muted">
            <div className="text-center mb-16">
                <Heading level={2}>Das sagen unsere Kunden</Heading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((t, i) => (
                    <PremiumCard key={i} className="p-6">
                        <div className="flex items-center gap-1 mb-4 text-secondary">
                            {[...Array(5)].map((_, idx) => (
                                <Star key={idx} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                        <p className="italic text-muted-foreground mb-6">"{t.text}"</p>
                        <div>
                            <div className="font-bold text-foreground">{t.name}</div>
                            <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</div>
                        </div>
                    </PremiumCard>
                ))}
            </div>
        </ContentSection>
    );
}

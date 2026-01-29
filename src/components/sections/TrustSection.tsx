"use client";

import { siteContent } from "@/content/site";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Plus, Shield, PawPrint, Users } from "lucide-react";

export function TrustSection() {
    const icons = {
        Plus: Plus,
        Shield: Shield,
        PawPrint: PawPrint,
        Users: Users,
    };

    return (
        <ContentSection background="muted" className="py-24 border-t border-border/40">
            <div className="text-center mb-12">
                <Heading level={2} className="mb-4">Warum Rösslimate?</Heading>
                <Text variant="muted" className="mx-auto">
                    Wir verbinden traditionelle Werte mit moderner Tiermedizin.
                </Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {siteContent.usps.map((usp, index) => {
                    const Icon = icons[usp.icon as keyof typeof icons] || Plus;
                    return (
                        <PremiumCard key={index} variant="default" className="flex flex-col items-center text-center p-8 hover:-translate-y-1 transition-transform duration-300">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-5">
                                <Icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-foreground mb-1">{usp.title}</h3>
                        </PremiumCard>
                    );
                })}
            </div>
        </ContentSection>
    );
}

"use client";

import Link from "next/link";
import { siteContent } from "@/content/site";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, User } from "lucide-react";

export function TeamPreview() {
    // Placeholder members to match the visual reference of 3 cards
    const members = [
        { name: "Lic. med. vet. Name", role: "Kleintierpraxis", color: "bg-[#e8e4dc]" },
        { name: "Dr. med. vet. Name", role: "Grosstierpraxis", color: "bg-[#dad6cc]" },
        { name: "TPA Name", role: "Praxisassistenz", color: "bg-[#e8e4dc]" },
    ];

    return (
        <ContentSection className="py-24">
            <div className="text-center mb-16 max-w-2xl mx-auto">
                <Heading level={2} className="mb-4">Unser Team</Heading>
                <Text variant="muted">
                    {siteContent.sections.philosophy.text}
                </Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {members.map((member, idx) => (
                    <PremiumCard key={idx} className="flex flex-col items-center text-center p-8 hover:-translate-y-1 transition-transform">
                        <div className={`w-24 h-24 rounded-full ${member.color} mb-6 flex items-center justify-center text-muted-foreground/30`}>
                            <User className="w-10 h-10" />
                        </div>
                        <h3 className="font-bold text-lg text-foreground mb-1">{member.name}</h3>
                        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{member.role}</p>
                    </PremiumCard>
                ))}
            </div>

            <div className="text-center">
                <Link href="/ueber-uns">
                    <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white">
                        {siteContent.sections.philosophy.cta} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </Link>
            </div>
        </ContentSection>
    );
}

import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface TeamFeatureProps {
    title: string;
    text: string;
    imageSrc?: string; // Placeholder for now
}

export function TeamFeature({ title, text }: TeamFeatureProps) {
    return (
        <ContentSection background="muted">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <Heading level={2} className="mb-6">{title}</Heading>
                    <Text variant="muted" size="lead" className="mb-8">{text}</Text>

                    <Link href="/ueber-uns">
                        <Button className="rounded-full h-12 px-8 text-base bg-primary hover:bg-primary/90 text-primary-foreground">
                            Unser Team kennenlernen <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Link>
                </div>

                <div className="relative">
                    <div className="aspect-[4/3] bg-white rounded-3xl shadow-xl overflow-hidden relative z-10">
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-gray-100">
                            <span className="opacity-50">Team Foto</span>
                        </div>
                    </div>
                    <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-secondary/20 rounded-full blur-3xl z-0"></div>
                </div>
            </div>
        </ContentSection>
    );
}

import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { siteContent } from "@/content/site";
import Link from "next/link";

export function FinalCTA() {
    const { finalCta } = siteContent.sections;
    return (
        <ContentSection background="white" className="text-center py-24 border-t border-border">
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">{finalCta.title}</h2>
                <p className="text-lg md:text-xl leading-relaxed mb-10 text-muted-foreground">
                    {finalCta.subtitle}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/kontakt"
                        className="bg-primary text-white hover:bg-primary/90 px-8 py-4 rounded-full font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                    >
                        {finalCta.buttonPrimary}
                    </Link>
                    <Link
                        href="tel:0323921516"
                        className="bg-white text-primary hover:bg-gray-50 border-2 border-primary px-8 py-4 rounded-full font-bold transition-all shadow-sm hover:shadow-md"
                    >
                        {finalCta.buttonSecondary}
                    </Link>
                </div>
            </div>
        </ContentSection>
    );
}

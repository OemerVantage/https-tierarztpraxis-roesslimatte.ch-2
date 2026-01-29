"use client";

import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";
import { ContentSection } from "@/components/ui/ContentSection";
import { Heading, Text } from "@/components/ui/Typography";
import { ArrowRight } from "lucide-react";

export function ServicesEntry() {
    const { kleintiere, nutztiere } = siteContent.sections.servicesSplit;

    return (
        <ContentSection className="py-0 px-0 md:px-0 bg-transparent">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[600px]">
                {/* Kleintiere Side */}
                <Link href="/kleintierpraxis" className="group relative block overflow-hidden">
                    <div className="absolute inset-0 bg-[#3A4D3F] transition-colors duration-500 z-10" />

                    <div className="relative z-20 h-full flex flex-col justify-center p-12 md:p-16 lg:p-24 text-white">
                        <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                            <Heading level={2} className="!text-white mb-6">Kleintierpraxis</Heading>
                            <Text className="text-white/80 mb-8 max-w-md text-lg leading-relaxed">{kleintiere.description}</Text>
                            <div className="flex flex-wrap gap-2 mb-10">
                                {kleintiere.animals.map((animal) => (
                                    <span key={animal} className="text-sm font-medium px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 hover:bg-white/20 transition-colors">
                                        {animal}
                                    </span>
                                ))}
                            </div>
                            <span className="inline-flex items-center text-[#d4a373] font-semibold text-lg group-hover:gap-2 transition-all">
                                Zur Kleintierpraxis <ArrowRight className="ml-2 w-5 h-5" />
                            </span>
                        </div>
                    </div>
                </Link>

                {/* Nutztiere Side */}
                <Link href="/gross-tierpraxis" className="group relative block overflow-hidden">
                    <div className="absolute inset-0 bg-[#f9f7f4] group-hover:bg-[#f2efe9] transition-colors duration-500 z-10" />

                    <div className="relative z-20 h-full flex flex-col justify-center p-12 md:p-16 lg:p-24 border-t md:border-t-0 md:border-l border-border/10">
                        <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                            <Heading level={2} className="mb-6 text-[#2c3e30]">{nutztiere.title}</Heading>
                            <Text variant="muted" className="mb-8 max-w-md text-lg leading-relaxed">{nutztiere.description}</Text>
                            <div className="flex flex-wrap gap-2 mb-10">
                                {nutztiere.animals.map((animal) => (
                                    <span key={animal} className="text-sm font-medium px-4 py-1.5 rounded-full bg-[#edebe6] text-[#2c3e30] hover:bg-[#e3e1dc] transition-colors">
                                        {animal}
                                    </span>
                                ))}
                            </div>
                            <span className="inline-flex items-center text-[#2c3e30] font-semibold text-lg group-hover:gap-2 transition-all">
                                Zur Grosstierpraxis <ArrowRight className="ml-2 w-5 h-5" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>
        </ContentSection>
    );
}

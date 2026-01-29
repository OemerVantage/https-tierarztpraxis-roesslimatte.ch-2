"use client";

import { siteContent } from "@/content/site";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils"; // Assuming this exists, if not I'll handle it.

// Minimal cn utility if not present, but usually it is in shadcn-like setups.
// If it fails, I'll remove it.

export function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-[#e87c48] font-bold tracking-wider uppercase text-sm mb-3 block">Häufige Fragen</span>
                        <h2 className="font-serif text-3xl lg:text-4xl font-bold mb-6 text-[#1c2e2a]">Wissenswertes</h2>
                        <p className="text-[#4a5d4e] text-lg leading-relaxed">
                            Antworten auf die wichtigsten Fragen rund um Ihren Besuch bei uns.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {siteContent.sections.faq.map((item, idx) => {
                            const isOpen = openIndex === idx;
                            return (
                                <div
                                    key={idx}
                                    className={cn(
                                        "border rounded-xl transition-all duration-300 overflow-hidden",
                                        isOpen ? "border-[#4a5d4e] bg-[#fdfaf7] shadow-sm" : "border-[#e6e2d8] bg-white hover:border-[#aeaeae]"
                                    )}
                                >
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                                        className="w-full flex items-center justify-between p-6 text-left"
                                    >
                                        <span className={cn("font-bold text-lg", isOpen ? "text-[#1c2e2a]" : "text-[#4a5d4e]")}>
                                            {item.question}
                                        </span>
                                        <span className={cn(
                                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors",
                                            isOpen ? "bg-[#4a5d4e] text-white" : "bg-[#f2efe9] text-[#4a5d4e]"
                                        )}>
                                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                        </span>
                                    </button>

                                    <div
                                        className={cn(
                                            "overflow-hidden transition-all duration-300 ease-in-out",
                                            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                                        )}
                                    >
                                        <div className="p-6 pt-0 text-[#6b7280] leading-relaxed">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

// Fallback utility if imports fail, but I can't put it outside easily.
// I'll assume lib/utils exists or simple string interpolation. 
// CHECK: user has provided src listing, lib/utils needs check?
// I'll check lib folder.

import Link from "next/link";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";
import { ArrowRight, PawPrint, Tractor } from "lucide-react";

export function TeaserCards() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">

                    {/* Left: Kleintierpraxis */}
                    <div className="bg-[#f2efe9] rounded-xl p-8 lg:p-12 border border-[#e6e2d8] flex flex-col items-start shadow-sm hover:shadow-md transition-shadow">
                        <div className="h-14 w-14 bg-white rounded-full flex items-center justify-center mb-6 text-[#4a5d4e]">
                            <PawPrint className="w-7 h-7" />
                        </div>
                        <h2 className="font-serif text-3xl lg:text-4xl font-bold text-[#1c2e2a] mb-4">
                            {siteContent.sections.servicesSplit.kleintiere.title}
                        </h2>
                        <p className="text-[#4a5d4e] text-lg mb-8 leading-relaxed max-w-md">
                            {siteContent.sections.servicesSplit.kleintiere.description}
                        </p>

                        <div className="mb-10 w-full">
                            <h4 className="font-bold text-sm uppercase tracking-wider text-[#1c2e2a] mb-4 opacity-80 border-b border-[#dad6cc] pb-2">Wir behandeln</h4>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                                {siteContent.sections.servicesSplit.kleintiere.animals.map((animal, idx) => (
                                    <li key={idx} className="flex items-center text-[#4a5d4e] font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#e87c48] mr-2 shrink-0"></span>
                                        {animal}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Link href={siteContent.nav.find(n => n.label === "Kleintiere")?.href || "/kleintierpraxis"} className="mt-auto">
                            <Button className="bg-[#4a5d4e] hover:bg-[#3d4d40] text-white rounded-full px-8 h-12 text-base">
                                Zur Kleintierpraxis <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </div>

                    {/* Right: Nutztiere und Pferde */}
                    <div className="bg-[#4a5d4e] rounded-xl p-8 lg:p-12 text-white flex flex-col items-start shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
                        {/* Background Pattern Hint */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none"></div>

                        <div className="h-14 w-14 bg-white/10 rounded-full flex items-center justify-center mb-6 text-white backdrop-blur-sm">
                            <Tractor className="w-7 h-7" />
                        </div>
                        <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">
                            {siteContent.sections.servicesSplit.nutztiere.title}
                        </h2>
                        <p className="text-white/80 text-lg mb-8 leading-relaxed max-w-md">
                            {siteContent.sections.servicesSplit.nutztiere.description}
                        </p>

                        <div className="mb-10 w-full relative z-10">
                            <h4 className="font-bold text-sm uppercase tracking-wider text-white mb-4 opacity-50 border-b border-white/20 pb-2">Wir behandeln</h4>
                            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                                {siteContent.sections.servicesSplit.nutztiere.animals.map((animal, idx) => (
                                    <li key={idx} className="flex items-center text-white/90 font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#e87c48] mr-2 shrink-0"></span>
                                        {animal}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <Link href={siteContent.nav.find(n => n.label === "Nutztiere und Pferde")?.href || "/gross-tierpraxis"} className="mt-auto relative z-10">
                            <Button className="bg-white text-[#4a5d4e] hover:bg-gray-100 rounded-full px-8 h-12 text-base font-semibold">
                                Zur Grosstierpraxis <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}

import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Phone, Plus, Shield, Clock, Heart, Users, PawPrint, HeartHandshake } from "lucide-react";

const icons = {
    Plus: Plus,
    Shield: Shield,
    PawPrint: PawPrint,
    Users: HeartHandshake,
};

export function Hero() {
    return (
        <div className="relative w-full">
            {/* Hero Section */}
            <section className="relative min-h-[85vh] w-full overflow-hidden bg-[#fdfaf7]">
                {/* Background Image */}
                <div className="absolute inset-0 w-full h-full">
                    <Image
                        src="/hero-combined.png"
                        alt="Tierarztpraxis Rösslimatte Team"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Overlay Gradient for blend effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fdfaf7]/40" />
                </div>

                {/* Center Light Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#fdfaf7]/0 via-[#fdfaf7]/40 to-[#fdfaf7]/40 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#fdfaf7]/50 via-[#fdfaf7]/20 to-transparent pointer-events-none" />

                {/* Main Content */}
                <div className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-4 pt-10 pb-20">
                    <div className="text-center max-w-2xl mx-auto">
                        {/* Headline */}
                        <h1 className="font-serif text-[#1c2e2a] text-4xl md:text-6xl lg:text-7xl leading-tight mb-4 text-balance font-bold drop-shadow-sm">
                            Tierarztpraxis
                            <br />
                            <span className="">Rösslimate</span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-[#4a5d4e] text-lg md:text-2xl mb-8 font-medium max-w-xl mx-auto leading-relaxed">
                            {siteContent.slogan}
                        </p>

                        {/* Primary CTAs */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                            <Link href={siteContent.links.booking}>
                                <Button className="bg-[#e87c48] hover:bg-[#d66c38] text-white px-8 py-6 rounded-full font-medium shadow-lg hover:shadow-xl transition-all text-lg h-auto">
                                    {siteContent.hero.ctaPrimary}
                                </Button>
                            </Link>
                            <Link href={siteContent.links.emergency}>
                                <Button variant="outline" className="bg-white hover:bg-gray-50 text-[#1c2e2a] px-8 py-6 rounded-full font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 border border-gray-200 text-lg h-auto">
                                    <Plus className="w-5 h-5 text-[#e87c48]" strokeWidth={3} />
                                    {siteContent.hero.ctaSecondary}
                                </Button>
                            </Link>
                        </div>

                        {/* Secondary CTAs */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                            <Link href="/kleintierpraxis" className="w-full sm:w-auto">
                                <div className="bg-[#4a5d4e] hover:bg-[#3d4d40] text-white px-6 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition-all text-base text-center cursor-pointer">
                                    {siteContent.hero.segmentKleintiere}
                                </div>
                            </Link>
                            <Link href="/gross-tierpraxis" className="w-full sm:w-auto">
                                <div className="bg-[#4a5d4e] hover:bg-[#3d4d40] text-white px-6 py-3 rounded-md font-medium shadow-md hover:shadow-lg transition-all text-base text-center cursor-pointer">
                                    {siteContent.hero.segmentGrosstiere}
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>

            </section>

            {/* USP Strip with curved top edge */}
            <section className="bg-[#fdfaf7] relative z-10 border-b border-[#f2efe9]">
                {/* Curved Top Edge - Dome shape (highest in middle, curving up into hero) */}
                <div className="absolute top-0 left-0 right-0 w-full overflow-hidden" style={{ height: '80px', transform: 'translateY(-98%)' }}>
                    <svg
                        viewBox="0 0 1440 80"
                        preserveAspectRatio="none"
                        className="w-full h-full"
                    >
                        <path
                            d="M0,0 C600,80 840,80 1440,0 L1440,80 L0,80 Z"
                            fill="#fdfaf7"
                        />
                    </svg>
                </div>
                <div className="pb-16 pt-4">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-4">
                            {siteContent.usps.map((usp, index) => {
                                // Fallback icon mapping
                                let UspIcon = Plus;
                                if (usp.icon === 'Plus') UspIcon = Plus;
                                if (usp.icon === 'Shield') UspIcon = Shield;
                                if (usp.icon === 'PawPrint') UspIcon = PawPrint;
                                if (usp.icon === 'Users') UspIcon = HeartHandshake;

                                return (
                                    <div key={index} className="flex flex-col items-center text-center group">
                                        <div className="w-16 h-16 rounded-full bg-[#f2efe9] group-hover:bg-[#e8e4dc] transition-colors flex items-center justify-center mb-4">
                                            <UspIcon className="w-7 h-7 text-[#4a5d4e] group-hover:scale-110 transition-transform" strokeWidth={2} />
                                        </div>
                                        <span className="text-[#1c2e2a] text-base font-medium max-w-[140px] leading-tight">{usp.title}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

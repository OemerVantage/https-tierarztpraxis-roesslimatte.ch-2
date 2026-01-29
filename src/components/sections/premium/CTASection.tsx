import { Button } from "@/components/ui/button"
import Image from "next/image"

interface CTASectionProps {
    title: string
    subtitle?: string
    buttonPrimary: { text: string; href: string }
    buttonSecondary?: { text: string; href: string }
    imageSrc: string
    imageAlt?: string
}

export function CTASection({
    title,
    subtitle,
    buttonPrimary,
    buttonSecondary,
    imageSrc,
    imageAlt = "Background"
}: CTASectionProps) {
    return (
        <section className="relative w-full py-32 md:py-40 overflow-hidden text-center text-white">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover"
                />
                {/* Overlay Gradient - Lighter for better image visibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60 mix-blend-multiply" />
                <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight drop-shadow-md">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-xl md:text-2xl text-white/90 font-medium mb-12 max-w-2xl mx-auto drop-shadow-sm">
                            {subtitle}
                        </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-secondary hover:bg-secondary/90 text-white shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all border-0">
                            {buttonPrimary.text}
                        </Button>

                        {buttonSecondary && (
                            <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 border-white/30 bg-transparent text-white hover:bg-white hover:text-primary backdrop-blur-sm transition-all">
                                {buttonSecondary.text}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}

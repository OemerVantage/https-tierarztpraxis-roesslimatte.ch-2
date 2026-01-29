import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

interface TeamBannerProps {
    title: string
    text: string
    imageSrc?: string
    ctaLink: string
    ctaText: string
}

export function TeamBanner({ title, text, imageSrc, ctaLink, ctaText }: TeamBannerProps) {
    return (
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-xl">
                {/* Placeholder or actual image if available */}
                <div className="absolute inset-0 bg-muted flex items-center justify-center">
                    {imageSrc ? (
                        <Image
                            src={imageSrc}
                            alt="Team"
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <span className="text-muted-foreground">Team Bild</span>
                    )}
                </div>
            </div>
            <div className="order-1 lg:order-2">
                <h2 className="text-3xl font-serif font-bold mb-6">{title}</h2>
                <div className="prose prose-lg text-muted-foreground mb-8">
                    <p>{text}</p>
                </div>
                <Link href={ctaLink}>
                    <Button size="lg" className="rounded-full px-8">{ctaText}</Button>
                </Link>
            </div>
        </div>
    )
}

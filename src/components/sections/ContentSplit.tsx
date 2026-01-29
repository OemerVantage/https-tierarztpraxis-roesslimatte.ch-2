import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ContentSplitProps {
    title: string
    text: string
    imageSrc?: string
    imageAlt?: string
    reverse?: boolean
    children?: React.ReactNode
}

export function ContentSplit({ title, text, imageSrc, imageAlt = "Image", reverse = false, children }: ContentSplitProps) {
    return (
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={cn("relative aspect-video lg:aspect-square rounded-2xl overflow-hidden shadow-xl", reverse ? "lg:order-2" : "lg:order-1")}>
                <div className="absolute inset-0 bg-muted flex items-center justify-center">
                    {imageSrc ? (
                        <Image
                            src={imageSrc}
                            alt={imageAlt}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <span className="text-muted-foreground">{imageAlt}</span>
                    )}
                </div>
            </div>
            <div className={cn("flex flex-col justify-center", reverse ? "lg:order-1" : "lg:order-2")}>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">{title}</h2>
                <div className="prose prose-lg text-muted-foreground mb-8">
                    <p>{text}</p>
                </div>
                {children}
            </div>
        </div>
    )
}

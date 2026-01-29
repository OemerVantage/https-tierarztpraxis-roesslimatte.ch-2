import { cn } from "@/lib/utils"
import Image from "next/image"
import { ContentBlock } from "./ContentBlock"

interface ImageTextSplitProps {
    title: string
    subtitle?: string
    text: string
    imageSrc: string
    imageAlt?: string
    reverse?: boolean
    children?: React.ReactNode
    imageAspect?: "square" | "portrait" | "landscape"
}

export function ImageTextSplit({
    title,
    subtitle,
    text,
    imageSrc,
    imageAlt = "Image",
    reverse = false,
    children,
    imageAspect = "square"
}: ImageTextSplitProps) {

    const aspectStyles = {
        square: "aspect-square",
        portrait: "aspect-[3/4]",
        landscape: "aspect-video"
    }

    return (
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image Side */}
            <div className={cn(
                "relative rounded-2xl overflow-hidden shadow-2xl",
                aspectStyles[imageAspect],
                reverse ? "lg:order-2" : "lg:order-1"
            )}>
                <div className="absolute inset-0 bg-muted flex items-center justify-center">
                    <Image
                        src={imageSrc}
                        alt={imageAlt}
                        fill
                        className="object-cover"
                    />
                    {/* Subtle Overlay to ensure image sits well */}
                    <div className="absolute inset-0 bg-primary/5 mix-blend-multiply" />
                </div>

                {/* Decorative Outline/Offset Element (Visual Dept) */}
                <div className="absolute inset-4 border border-white/20 rounded-xl" />
            </div>

            {/* Content Side */}
            <div className={cn(
                "flex flex-col justify-center",
                reverse ? "lg:order-1" : "lg:order-2"
            )}>
                <ContentBlock
                    title={title}
                    subtitle={subtitle}
                    text={text}
                    align="left"
                    withLine
                >
                    {children}
                </ContentBlock>
            </div>
        </div>
    )
}

import { cn } from "@/lib/utils"
import React from "react"

interface PremiumSectionProps extends React.HTMLAttributes<HTMLElement> {
    container?: boolean
    spacing?: "sm" | "default" | "lg" | "xl"
    bg?: "white" | "sand" | "warm-white" | "brand-light"
    pattern?: boolean
}

export function PremiumSection({
    children,
    className,
    container = true,
    spacing = "default",
    bg = "warm-white",
    pattern = false,
    ...props
}: PremiumSectionProps) {

    // Spacing hierarchy - more generous for premium feel
    const spacingStyles = {
        sm: "py-12 md:py-16",
        default: "py-20 md:py-28", // Increased from 16/24
        lg: "py-24 md:py-32",
        xl: "py-32 md:py-40"
    }

    // Color system based on the requested palette
    const bgStyles = {
        white: "bg-white",
        sand: "bg-[#f2efe9]", // Matching --color-muted
        "warm-white": "bg-[#fdfaf7]", // Matching --color-background
        "brand-light": "bg-[#4a5d4e]/5" // Very subtle tint of primary
    }

    return (
        <section
            className={cn(
                bgStyles[bg],
                spacingStyles[spacing],
                "relative overflow-hidden", // For potential patterns
                className
            )}
            {...props}
        >
            {pattern && (
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/noise.png')] mix-blend-multiply" />
            )}

            {container ? (
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    {children}
                </div>
            ) : children}
        </section>
    )
}

import { cn } from "@/lib/utils"

import Image from "next/image"

interface PremiumCardProps {
    title: string
    description?: string
    icon?: React.ComponentType<any>
    imageSrc?: string
    imageAlt?: string
    accentColor?: "primary" | "secondary"
    className?: string
    action?: React.ReactNode
}

export function PremiumCard({
    title,
    description,
    icon: Icon,
    imageSrc,
    imageAlt,
    accentColor = "primary",
    className,
    action
}: PremiumCardProps) {
    return (
        <div className={cn(
            "group relative h-full bg-white rounded-xl overflow-hidden transition-all duration-500",
            "border border-border/40 hover:border-primary/30",
            "shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)]",
            "hover:-translate-y-1",
            className
        )}>
            {/* Top Image if present */}
            {imageSrc && (
                <div className="relative h-48 w-full overflow-hidden">
                    <Image
                        src={imageSrc}
                        alt={imageAlt || title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />

                    {/* Icon overlaid on image if both exist */}
                    {Icon && (
                        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                            <Icon className="w-5 h-5" />
                        </div>
                    )}
                </div>
            )}

            <div className="p-6 md:p-8 flex flex-col h-full">
                {/* Icon if no image */}
                {!imageSrc && Icon && (
                    <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300",
                        accentColor === "primary" ? "bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white" : "bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white"
                    )}>
                        <Icon className="w-6 h-6" />
                    </div>
                )}

                <h3 className={cn(
                    "font-serif font-bold text-xl md:text-2xl mb-3 text-foreground group-hover:text-primary transition-colors",
                    !imageSrc && "mt-auto" // Push title down if no image/icon to balance? No, keeping standard.
                )}>
                    {title}
                </h3>

                {description && (
                    <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                        {description}
                    </p>
                )}

                {action && (
                    <div className="mt-auto pt-4 flex items-center text-primary font-medium text-sm group-hover:translate-x-1 transition-transform">
                        {action}
                    </div>
                )}
            </div>

            {/* Bottom accent line */}
            <div className={cn(
                "absolute bottom-0 left-0 w-full h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left",
                accentColor === "primary" ? "bg-primary" : "bg-secondary"
            )} />
        </div>
    )
}

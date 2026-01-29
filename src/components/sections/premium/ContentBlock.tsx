import { cn } from "@/lib/utils"

interface ContentBlockProps {
    title?: string
    subtitle?: string
    text?: string
    align?: "left" | "center" | "right"
    className?: string
    children?: React.ReactNode
    withLine?: boolean
}

export function ContentBlock({
    title,
    subtitle,
    text,
    align = "left",
    className,
    children,
    withLine = false
}: ContentBlockProps) {

    const alignStyles = {
        left: "text-left items-start",
        center: "text-center items-center mx-auto",
        right: "text-right items-end ml-auto"
    }

    return (
        <div className={cn("flex flex-col max-w-3xl", alignStyles[align], className)}>
            {subtitle && (
                <span className="text-secondary font-bold tracking-widest uppercase text-xs md:text-sm mb-3">
                    {subtitle}
                </span>
            )}

            {title && (
                <h2 className={cn(
                    "font-serif font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-6 leading-tight",
                    "drop-shadow-sm" // Subtle lift
                )}>
                    {title}
                </h2>
            )}

            {withLine && (
                <div className={cn(
                    "h-1 w-20 bg-secondary rounded-full mb-8",
                    align === "center" && "mx-auto"
                )} />
            )}

            {text && (
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-sans mb-8 text-pretty">
                    {text}
                </p>
            )}

            {children}
        </div>
    )
}

import { cn } from "@/lib/utils";
import React from "react";

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export function Heading({
    children,
    className,
    level = 2,
    ...props
}: {
    children: React.ReactNode;
    className?: string;
    level?: HeadingLevel;
} & React.HTMLAttributes<HTMLHeadingElement>) {
    const Tag = `h${level}` as HeadingTag;

    const styles: Record<HeadingLevel, string> = {
        1: "text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-primary",
        2: "text-3xl md:text-4xl font-semibold leading-tight tracking-tight text-primary",
        3: "text-2xl md:text-3xl font-medium leading-normal",
        4: "text-xl md:text-2xl font-medium",
        5: "text-lg md:text-xl font-medium",
        6: "text-base md:text-lg font-medium uppercase tracking-wide",
    };

    return React.createElement(
        Tag,
        { className: cn(styles[level], className), ...props },
        children
    );
}


export function Text({
    children,
    className,
    size = "default",
    variant = "default",
    ...props
}: {
    children: React.ReactNode;
    className?: string;
    size?: "sm" | "default" | "lg" | "lead";
    variant?: "default" | "muted" | "primary";
} & React.HTMLAttributes<HTMLParagraphElement>) {
    const sizes = {
        sm: "text-sm",
        default: "text-base",
        lg: "text-lg",
        lead: "text-lg md:text-xl leading-relaxed",
    };

    const variants = {
        default: "text-foreground",
        muted: "text-muted-foreground",
        primary: "text-primary font-medium",
    };

    return (
        <p className={cn(sizes[size], variants[variant], "max-w-prose", className)} {...props}>
            {children}
        </p>
    );
}

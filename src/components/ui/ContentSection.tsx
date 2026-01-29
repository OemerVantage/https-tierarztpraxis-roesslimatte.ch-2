import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    wrapperClassName?: string;
    background?: "white" | "muted" | "primary" | "accent";
    size?: "default" | "sm" | "lg" | "none";
}

export function ContentSection({
    children,
    className,
    wrapperClassName,
    background = "white",
    size = "default",
    ...props
}: SectionProps) {
    const bgStyles = {
        white: "bg-background",
        muted: "bg-muted",
        primary: "bg-primary text-primary-foreground",
        accent: "bg-accent/30",
    };

    const sizeStyles = {
        default: "py-16 md:py-24",
        sm: "py-10 md:py-16",
        lg: "py-24 md:py-32",
        none: "",
    };

    return (
        <section
            className={cn(sizeStyles[size], "relative overflow-hidden", bgStyles[background], className)}
            {...props}
        >
            <div className={cn("container mx-auto px-4 md:px-6 relative z-10", wrapperClassName)}>
                {children}
            </div>
        </section>
    );
}

import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    variant?: "default" | "feature" | "clean";
}

export function PremiumCard({ children, className, variant = "default", ...props }: CardProps) {
    const variants = {
        default: "bg-white border border-border shadow-sm hover:shadow-md transition-shadow duration-300",
        feature: "bg-white/80 backdrop-blur-sm border-none shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300",
        clean: "bg-transparent border-none shadow-none",
    };

    return (
        <div
            className={cn("rounded-xl overflow-hidden p-6", variants[variant], className)}
            {...props}
        >
            {children}
        </div>
    );
}

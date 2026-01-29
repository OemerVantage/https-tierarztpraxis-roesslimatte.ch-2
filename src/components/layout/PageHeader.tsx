import Image from "next/image";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    imageSrc: string;
    imageAlt: string;
    className?: string;
    align?: "center" | "left";
}

export function PageHeader({
    title,
    subtitle,
    imageSrc,
    imageAlt,
    className,
    align = "center"
}: PageHeaderProps) {
    return (
        <section className={cn("relative w-full h-[300px] md:h-[400px] overflow-hidden bg-primary/10", className)}>
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    fill
                    className="object-cover object-center"
                    priority
                />
                <div className="absolute inset-0 bg-primary/40 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>

            {/* Content */}
            <div className={cn(
                "relative z-10 container mx-auto px-4 h-full flex flex-col justify-center text-white",
                align === "center" ? "items-center text-center" : "items-start text-left"
            )}>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-md">
                    {title}
                </h1>
                {subtitle && (
                    <p className="text-lg md:text-2xl font-medium text-white/90 max-w-2xl drop-shadow-sm">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    );
}

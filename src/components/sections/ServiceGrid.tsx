import { PremiumCard } from "@/components/ui/PremiumCard"
import { Check, Stethoscope } from "lucide-react"

interface ServiceItem {
    title: string
    description: string
}

interface ServiceGridProps {
    services: ServiceItem[]
    columns?: 2 | 3
}

export function ServiceGrid({ services, columns = 3 }: ServiceGridProps) {
    return (
        <div className={`grid md:grid-cols-2 lg:grid-cols-${columns} gap-6`}>
            {services.map((service, idx) => (
                <PremiumCard key={idx} className="h-full border-t-4 border-t-primary/10 hover:border-t-primary transition-colors">
                    <div className="p-6 h-full flex flex-col">
                        <div className="mb-4 text-primary bg-primary/5 w-12 h-12 rounded-lg flex items-center justify-center">
                            <Stethoscope className="h-6 w-6" />
                        </div>
                        <h3 className="font-bold text-xl mb-2 font-serif">{service.title}</h3>
                        <p className="text-muted-foreground flex-grow">{service.description}</p>
                    </div>
                </PremiumCard>
            ))}
        </div>
    )
}

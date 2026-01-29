import { PremiumCard } from "@/components/ui/PremiumCard";
import { ShieldCheck, Star, Clock, CheckCircle } from "lucide-react"

interface FeatureItem {
    title: string
    text: string
    icon?: string
}

interface FeatureGridProps {
    title?: string
    features: FeatureItem[]
}

export function FeatureGrid({ title, features }: FeatureGridProps) {
    return (
        <div className="w-full">
            {title && <h2 className="text-3xl font-serif font-bold text-center mb-12">{title}</h2>}
            <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, idx) => (
                    <PremiumCard key={idx} className="text-center h-full hover:shadow-md transition-shadow">
                        <div className="p-6 h-full flex flex-col items-center">
                            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center text-secondary mb-4 mx-auto">
                                <CheckCircle className="w-6 h-6" />
                            </div>
                            <h3 className="font-bold text-xl mb-3 font-serif">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.text}</p>
                        </div>
                    </PremiumCard>))}
            </div>
        </div>
    )
}

import { siteContent } from "@/content/site";
import { Stethoscope, Activity, Syringe, Heart, Microscope, Baby, Users } from "lucide-react";

const iconMap = {
    "Vorsorge und Impfungen": Syringe,
    "Diagnostik": Microscope,
    "Chirurgie und Notfallmedizin": Activity,
    "Zahnmedizin": Heart, // Placeholder, could be better
    "Bestandesbetreuung": Users,
    "Reproduktion": Baby,
    "Beratung und Prävention": Stethoscope
};

export function ServicesOverview() {
    return (
        <section className="py-24 bg-[#fdfaf7]">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <span className="text-[#e87c48] font-bold tracking-wider uppercase text-sm mb-3 block">Unsere Leistungen</span>
                    <h2 className="font-serif text-4xl font-bold mb-6 text-[#1c2e2a]">Medizinische Kompetenz</h2>
                    <p className="text-[#4a5d4e] text-lg leading-relaxed">
                        Wir bieten ein breites Spektrum an tierärztlichen Leistungen für eine umfassende Betreuung Ihrer Tiere – modern vernetzt und persönlich.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {siteContent.sections.servicesOverview.map((service, idx) => {
                        const Icon = iconMap[service.title as keyof typeof iconMap] || Stethoscope;

                        return (
                            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-all border border-[#f2efe9] group">
                                <div className="h-12 w-12 bg-[#f2efe9] rounded-lg flex items-center justify-center mb-6 text-[#4a5d4e] group-hover:bg-[#4a5d4e] group-hover:text-white transition-colors">
                                    <Icon className="w-6 h-6" strokeWidth={2} />
                                </div>
                                <h3 className="font-serif text-xl font-bold text-[#1c2e2a] mb-3">{service.title}</h3>
                                <p className="text-[#6b7280] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

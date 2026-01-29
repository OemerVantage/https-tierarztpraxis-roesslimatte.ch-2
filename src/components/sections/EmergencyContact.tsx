import { Phone, Clock, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/content/site"

export function EmergencyContact() {
    return (
        <div className="bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-destructive mb-8">Notfallnummer</h2>

            <div className="flex flex-col items-center justify-center gap-6 mb-8">
                <a href={`tel:${siteContent.contact.phone.replace(/\s/g, "")}`} className="group">
                    <div className="text-4xl md:text-6xl font-black text-foreground group-hover:text-destructive transition-colors tracking-tight flex items-center gap-4 justify-center">
                        <Phone className="w-8 h-8 md:w-12 md:h-12" />
                        {siteContent.contact.phone}
                    </div>
                </a>
                <div className="flex items-center gap-2 text-muted-foreground bg-white px-4 py-2 rounded-full border">
                    <Clock className="w-4 h-4" />
                    <span className="font-medium">24h / 365 Tage erreichbar</span>
                </div>
            </div>

            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Ausserhalb der regulären Öffnungszeiten werden Sie direkt mit dem diensthabenden Tierarzt verbunden oder auf unsere Notfallnummer umgeleitet.
            </p>

            <div className="grid md:grid-cols-2 gap-4 text-left bg-white p-6 rounded-xl border">
                <div>
                    <h3 className="font-bold mb-2">Kleintiere und Heimtiere</h3>
                    <p className="text-sm text-muted-foreground">Bitte melden Sie sich telefonisch an, damit wir alles für Ihre Ankunft vorbereiten können.</p>
                </div>
                <div>
                    <h3 className="font-bold mb-2">Grosstiere und Pferde</h3>
                    <p className="text-sm text-muted-foreground">Wir kommen zu Ihnen in den Stall. Bitte beschreiben Sie den Notfall am Telefon so genau wie möglich.</p>
                </div>
            </div>
        </div>
    )
}

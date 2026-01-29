import Link from "next/link";
import { siteContent } from "@/content/site";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-primary text-primary-foreground pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-primary-foreground/10 pb-12">

                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="block">
                            <h3 className="font-serif text-2xl font-bold tracking-tight">{siteContent.shortName}</h3>
                        </Link>
                        <p className="text-primary-foreground/80 leading-relaxed max-w-sm">
                            {siteContent.description}
                        </p>
                        <div className="flex gap-4">
                            {/* Social Placeholders */}
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-white">Navigation</h4>
                        <ul className="space-y-4">
                            {siteContent.nav.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="text-primary-foreground/70 hover:text-white hover:translate-x-1 inline-block transition-all">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-white">Kontakt</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-primary-foreground/70">
                                <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-secondary" />
                                <span>
                                    {siteContent.contact.address.street}<br />
                                    {siteContent.contact.address.city}
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-primary-foreground/70">
                                <Phone className="w-5 h-5 shrink-0 text-secondary" />
                                <a href={`tel:${siteContent.contact.phone.replace(/ /g, '')}`} className="hover:text-white transition-colors">
                                    {siteContent.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 text-primary-foreground/70">
                                <Mail className="w-5 h-5 shrink-0 text-secondary" />
                                <a href={`mailto:${siteContent.contact.email}`} className="hover:text-white transition-colors">
                                    {siteContent.contact.email}
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-6 text-white">Öffnungszeiten</h4>
                        <ul className="space-y-2 text-primary-foreground/70 text-sm">
                            <li className="flex justify-between border-b border-primary-foreground/10 pb-2">
                                <span>Mo - Fr</span>
                                <span>07:30 – 12:00</span>
                            </li>
                            <li className="flex justify-between border-b border-primary-foreground/10 pb-2">
                                <span></span>
                                <span>14:00 – 18:00</span>
                            </li>
                            <li className="flex justify-between border-b border-primary-foreground/10 pb-2">
                                <span>Samstag</span>
                                <span>08:00 – 12:00</span>
                            </li>
                            <li className="pt-2 text-secondary font-bold flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                                24h Notfalldienst
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/40">
                    <p>&copy; {new Date().getFullYear()} {siteContent.name}</p>
                    <div className="flex gap-6">
                        <Link href="/impressum" className="hover:text-white transition-colors">Impressum</Link>
                        <Link href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

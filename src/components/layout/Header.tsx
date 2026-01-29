"use client";

import * as React from "react";
import Link from "next/link";
import { siteContent } from "@/content/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    {/* Placeholder Logo Icon */}
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cross"><path d="M11 2a2 2 0 0 0-2 2v5H4a2 2 0 0 0-2 2v2c0 1.1.9 2 2 2h5v5c0 1.1.9 2 2 2h2a2 2 0 0 0 2-2v-5h5a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-5V4a2 2 0 0 0-2-2Z" /></svg>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-serif text-lg font-bold leading-none tracking-tight text-primary">
                            {siteContent.name.split(" ")[0]}
                        </span>
                        <span className="font-serif text-xl font-bold leading-none text-foreground">
                            {siteContent.name.split(" ")[1]}
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {siteContent.nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors hover:underline hover:underline-offset-4"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <Button variant="default" className="bg-primary hover:bg-primary/90 hidden lg:inline-flex">
                        <Phone className="mr-2 h-4 w-4" />
                        {siteContent.contact.phone}
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-foreground"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-background border-b shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
                    {siteContent.nav.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-lg font-medium py-2 border-b border-border/50"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Button className="w-full mt-4 bg-primary">
                        <Phone className="mr-2 h-4 w-4" />
                        Anrufen
                    </Button>
                </div>
            )}
        </header>
    );
}

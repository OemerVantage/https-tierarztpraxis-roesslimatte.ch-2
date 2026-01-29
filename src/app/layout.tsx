import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Inter for modern body and headlines
import "./globals.css";
import { siteContent } from "@/content/site";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

const fontSans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  title: {
    default: siteContent.name,
    template: `%s | ${siteContent.name}`,
  },
  description: siteContent.slogan,
  applicationName: siteContent.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <JsonLd />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

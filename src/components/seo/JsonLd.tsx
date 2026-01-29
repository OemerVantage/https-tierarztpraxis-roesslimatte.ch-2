import { siteContent } from "@/content/site";

export function JsonLd() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "VeterinaryCare",
        "name": siteContent.name,
        "image": "https://tierarztpraxis-roesslimatte.ch/hero-dog.png", // enhancing with absolute url approximation if needed
        "url": "https://tierarztpraxis-roesslimatte.ch",
        "telephone": siteContent.contact.phone,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": siteContent.contact.address.street,
            "addressLocality": siteContent.contact.address.city.split(" ")[1],
            "postalCode": siteContent.contact.address.city.split(" ")[0],
            "addressCountry": "CH"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 47.045, // Placeholder, ideally should be exact
            "longitude": 7.276
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                ],
                "opens": "08:00",
                "closes": "12:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                ],
                "opens": "13:30",
                "closes": "18:00"
            },
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "08:00",
                "closes": "12:00"
            }
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

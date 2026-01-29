export const siteContent = {
    name: "Tierarztpraxis Rösslimate",
    shortName: "Rösslimate",
    slogan: "Kompetenz für Klein- und Grosstiere in Aarberg",
    description: "Ihre kompetente Tierarztpraxis für Kleintiere, Nutztiere und Pferde in Aarberg. 24h Notfalldienst, persönlich und erfahren.",
    contact: {
        phone: "032 392 15 16",
        email: "info@roesslimate.ch",
        address: {
            street: "Rösslimate 1",
            city: "3270 Aarberg",
        },
        googleMapsLink: "https://maps.google.com/?q=Tierarztpraxis+Rösslimate+Aarberg",
        openingHours: {
            weekdays: "07:30 – 12:00 / 14:00 – 18:00",
            saturday: "08:00 – 12:00 (nur mit Termin)",
            emergency: "24h Notfalldienst (032 392 15 16)"
        }
    },
    links: {
        booking: "/kontakt",
        emergency: "/notfall",
    },
    nav: [
        { label: "Kleintiere", href: "/kleintierpraxis" },
        { label: "Nutztiere und Pferde", href: "/gross-tierpraxis" },
        { label: "Notfall", href: "/notfall" },
        { label: "Über uns", href: "/ueber-uns" },
        { label: "Kontakt", href: "/kontakt" },
    ],
    usps: [
        { title: "Moderne Tiermedizin", icon: "Plus" },
        { title: "24h-Notfalldienst", icon: "Shield" },
        { title: "Kleintier und Nutztier Kompetenzen", icon: "PawPrint" },
        { title: "Persönliche Betreuung", icon: "Users" },
    ],
    hero: {
        title: "Tierarztpraxis Rösslimate",
        subtitle: "Kompetenz für Klein- und Grosstiere in Aarberg",
        ctaPrimary: "Termin anfragen",
        ctaSecondary: "Notfallnummer",
        segmentKleintiere: "Für Kleintiere",
        segmentGrosstiere: "Für Nutztiere und Pferde",
    },
    // Detailed content for specific pages
    pages: {
        kleintiere: {
            intro: {
                title: "Rundum versorgt.",
                text: "In unserer Kleintierpraxis steht die individuelle und liebevolle Betreuung Ihres Haustieres im Mittelpunkt. Wir verbinden moderne Schulmedizin mit persönlicher Zuwendung, damit sich Ihr Tier bei uns sicher fühlt."
            },
            animals: [
                { name: "Hunde", icon: "Dog" },
                { name: "Katzen", icon: "Cat" },
                { name: "Kaninchen", icon: "Rabbit" },
                { name: "Meerschweinchen", icon: "Rat" },
                { name: "Hamster und Nager", icon: "Mouse" },
                { name: "Vögel", icon: "Bird" },
                { name: "Weitere Heimtiere", icon: "PawPrint" }
            ],
            services: [
                { title: "Vorsorge und Impfungen", description: "Jährliche Gesundheitschecks, individuelle Impfberatung, Parasitenprophylaxe und Reisevorbereitung." },
                { title: "Diagnostik", description: "Hauseigenes Labor für Blutanalysen, digitales Röntgen und Ultraschall für schnelle und präzise Diagnosen." },
                { title: "Chirurgie", description: "Weichteilchirurgie, Kastrationen, Wundversorgungen und Notfalleingriffe in unserem modernen OP." },
                { title: "Zahnmedizin", description: "Professionelle Zahnreinigung, Zahnsteinentfernung, Polieren und Extraktionen inkl. Dentalröntgen." },
                { title: "Innere Medizin", description: "Abklärung und Behandlung von organischen Erkrankungen, Stoffwechselstörungen und Infektionskrankheiten." },
                { title: "Ernährung und Prävention", description: "Gewichtsmanagement, Diätberatung bei Erkrankungen und Welpenberatung." }
            ],
            process: {
                title: "Ein entspannter Besuch",
                steps: [
                    { title: "Termin", description: "Telefonische Anmeldung für kurze Wartezeiten." },
                    { title: "Ankunft", description: "Stressfreier Empfang und getrennte Wartebereiche." },
                    { title: "Untersuchung", description: "Gründlicher Check und Besprechung der Symptome." },
                    { title: "Behandlung", description: "Individuelle Therapie oder weitere Diagnostik." },
                    { title: "Nachsorge", description: "Besprechung der weiteren Pflege zu Hause." }
                ]
            },
            team: {
                title: "Ihr Team für Kleintiere",
                text: "Unsere Tierärzte und TPAs sind spezialisiert auf die Bedürfnisse von Kleintieren und bilden sich stetig weiter."
            }
        },
        nutztiere: {
            intro: {
                title: "Partner der Landwirtschaft.",
                text: "Als kompetenter Partner für Landwirte und Pferdehalter bieten wir eine umfassende Bestandesbetreuung und Einzeltiermedizin. Wir verstehen die Bedürfnisse moderner Betriebe."
            },
            categories: [
                "Rinder und Kälber",
                "Pferde",
                "Schweine",
                "Schafe und Ziegen",
                "Neuweltkameliden"
            ],
            services: [
                { title: "Allgemeine Grosstierpraxis", description: "Kurative Einzelbehandlungen bei Krankheit oder Unfall auf dem Hof." },
                { title: "Bestandesbetreuung", description: "Integrierte tierärztliche Bestandesbetreuung (ITB) für Rindvieh- und Schweinebetriebe." },
                { title: "Chirurgie und Notfall", description: "Notfallversorgung rund um die Uhr, Kaiserschnitt, Labmagen-OPs und Wundversorgung." },
                { title: "Reproduktion", description: "Fruchtbarkeitsdiagnostik, Trächtigkeitsuntersuchungen (Ultraschall), KB und Geburtshilfe." },
                { title: "Lahmheitsdiagnostik", description: "Klauenpflege-Beratung und Behandlung von Lahmheiten." },
                { title: "Labor", description: "Schnelle Analyse von Milchproben, Kotproben und Blut direkt im Haus." },
                { title: "Beratung", description: "Haltungsoptimierung, Fütterungsberatung und Eutergesundheit." }
            ],
            workflow: {
                title: "Vor Ort und in der Praxis",
                text: "Unsere gut ausgerüsteten Praxis-Fahrzeuge ermöglichen eine effiziente Behandlung direkt bei Ihnen im Stall. Für spezialisierte Eingriffe oder Medikamentenbezug steht Ihnen unsere Praxis in Aarberg offen."
            },
            values: {
                title: "Worauf Sie zählen können",
                items: [
                    { title: "Verlässlichkeit", text: "Wir sind da, wenn Sie uns brauchen. 24h an 365 Tagen." },
                    { title: "Erfahrung", text: "Langjährige Praxis in der Nutztier- und Pferdemedizin." },
                    { title: "Effizienz", text: "Schnelle Diagnosen und wirtschaftlich sinnvolle Therapien." }
                ]
            }
        },
        notfall: {
            intro: {
                title: "Wir sind im Notfall für Sie da.",
                text: "Ruhe bewahren. Wir helfen Ihnen und Ihrem Tier kompetent und schnell."
            },
            steps: [
                { title: "Ruhe bewahren", text: "Versuchen Sie, beruhigend auf das Tier einzuwirken." },
                { title: "Anrufen", text: "Melden Sie sich telefonisch an, damit wir alles vorbereiten können." },
                { title: "Tier sichern", text: "Vorsicht bei verletzten Tieren (Beissgefahr). Ggf. Maulkorb anlegen." },
                { title: "Anfahrt", text: "Kommen Sie nach telefonischer Rücksprache direkt zur Praxis." }
            ],
            symptoms: [
                "Starke, nicht stillbare Blutungen",
                "Atemnot oder bläuliche Schleimhäute",
                "Bewusstlosigkeit oder Zusammenbruch",
                "Anhaltendes Erbrechen oder Durchfall",
                "Verdacht auf Vergiftung",
                "Geburtsschwierigkeiten",
                "Unfähigkeit, Urin abzusetzen",
                "Schwere Verletzungen nach Unfall"
            ],
            transport: {
                title: "Transport und Ankunft",
                text: "Bitte transportieren Sie Ihr Tier so sicher wie möglich. Bei grossen Hunden wenn möglich zu zweit kommen. Nutzen Sie unsere Parkplätze direkt vor dem Eingang."
            },
            reassurance: "Unser Team ist für medizinische Notfälle bestens ausgerüstet. Auch ausserhalb der regulären Öffnungszeiten erreichen Sie über unsere Notfallnummer stets einen diensthabenden Tierarzt."
        },
        ueberUns: {
            philosophy: {
                title: "Mit Herz und Verstand.",
                text: "Die Tierarztpraxis Rösslimate steht für eine Tiermedizin auf Augenhöhe. Wir behandeln jedes Tier so, als wäre es unser eigenes – mit höchster medizinischer Sorgfalt und persönlicher Empathie."
            },
            vision: {
                title: "Unsere Vision",
                text: "Eine Tiermedizin, die keine Kompromisse macht – weder bei der Qualität der Behandlung noch bei der Menschlichkeit im Umgang. Wir möchten, dass sich jedes Tier und jeder Tierhalter bei uns willkommen fühlt."
            },
            mission: {
                title: "Unsere Mission",
                text: "Wir verbinden modernste Veterinärmedizin mit bodenständiger Praxisnähe. Für Kleintierbesitzer wie für Landwirte bieten wir kompetente, ehrliche und zugängliche Tiermedizin – heute und in Zukunft."
            },
            history: {
                title: "Verwurzelt in Aarberg",
                text: "Seit vielen Jahren ist die Rösslimate eine feste Anlaufstelle für Tierhalter in der Region. Was als klassische Landpraxis begann, hat sich zu einem modernen Zentrum für Klein- und Grosstiere entwickelt, ohne dabei die bodenständigen Wurzeln zu vergessen."
            },
            usp: {
                title: "Warum Rösslimate?",
                items: [
                    { title: "Gemischte Praxis", text: "Breites Wissen durch die Behandlung von Gross- und Kleintieren." },
                    { title: "Modernste Technik", text: "Digitales Röntgen, Ultraschall und Labor auf Klinik-Niveau." },
                    { title: "Familiär", text: "Ein eingespieltes Team, das Sie und Ihr Tier persönlich kennt." }
                ]
            }
        }
    },
    // Sections for Home Page and Shared Components compatibility
    sections: {
        servicesSplit: {
            kleintiere: {
                title: "Kleintierpraxis",
                description: "Umfassende medizinische Versorgung für Ihre Haustiere. Von der Vorsorge bis zur spezifischen Chirurgie sind wir für Sie da.",
                animals: ["Hunde", "Katzen", "Kaninchen", "Meerschweinchen", "Hamster", "Vögel", "weitere Kleintiere"]
            },
            nutztiere: {
                title: "Nutztiere und Pferde",
                description: "Professionelle Bestandesbetreuung und Einzeltiermedizin. Ambulant auf Ihrem Hof oder in der Praxis.",
                animals: ["Rinder und Kälber", "Pferde", "Schweine", "Schafe und Ziegen", "Neuweltkameliden"]
            }
        },
        servicesOverview: [
            { title: "Vorsorge und Impfungen", description: "Gesundheitschecks, Impfberatung und Parasitenprophylaxe." },
            { title: "Diagnostik", description: "Modernes Labor, Digitales Röntgen und Ultraschall direkt im Haus." },
            { title: "Chirurgie und Notfallmedizin", description: "Routineeingriffe, Weichteilchirurgie und 24h Notfallversorgung." },
            { title: "Zahnmedizin", description: "Professionelle Zahnreinigung und Zahnsanierungen." },
            { title: "Bestandesbetreuung", description: "Strategische Beratung für landwirtschaftliche Betriebe." },
            { title: "Reproduktion", description: "Fruchtbarkeitsmanagement und Geburtshilfe." },
            { title: "Beratung und Prävention", description: "Fütterungsberatung und Haltungsoptimierung." }
        ],
        philosophy: {
            title: "Unser Team und Philosophie",
            text: "Wir verbinden langjährige Erfahrung mit modernster Tiermedizin. Das Wohl Ihres Tieres und eine vertrauensvolle Zusammenarbeit stehen für uns an erster Stelle.",
            values: ["Kompetenz", "Sorgfalt", "Respekt", "Erfahrung"],
            cta: "Unser Team kennenlernen"
        },
        location: {
            title: "Praxis und Standort",
            text: "Zentral gelegen in Aarberg mit eigenen Parkplätzen. Wir freuen uns auf Ihren Besuch in unserer modernen Praxis.",
            cta: "Standort und Öffnungszeiten"
        },
        faq: [
            { question: "Muss ich einen Termin vereinbaren?", answer: "Ja, um Wartezeiten kurz zu halten, bitten wir um telefonische Terminvereinbarung. Notfälle behandeln wir selbstverständlich prioritär." },
            { question: "Was mache ich im Notfall?", answer: "Rufen Sie uns sofort unter unserer Notfallnummer an. Ausserhalb der Öffnungszeiten werden Sie direkt mit dem diensthabenden Tierarzt verbunden." },
            { question: "Welche Tiere behandeln Sie?", answer: "Wir sind eine gemischte Praxis und behandeln Kleintiere (Hunde, Katzen, Heimtiere) sowie Nutztiere (Rinder, Schweine, kleine Wiederkäuer) und Pferde." },
            { question: "Wie läuft der Erstbesuch ab?", answer: "Bitte bringen Sie den Impfpass und allfällige Vorbefunde mit. Wir nehmen uns Zeit für eine gründliche Anamnese und Untersuchung." },
            { question: "Welche Zahlungsmöglichkeiten gibt es?", answer: "Sie können bei uns bar, mit EC-Karte, PostFinance Card oder per Rechnung (für Stammkunden) bezahlen." }
        ],
        finalCta: {
            title: "Wir sind für Ihr Tier da.",
            subtitle: "Kompetent. Persönlich. Rund um die Uhr.",
            buttonPrimary: "Termin anfragen",
            buttonSecondary: "Anrufen"
        }
    }
}

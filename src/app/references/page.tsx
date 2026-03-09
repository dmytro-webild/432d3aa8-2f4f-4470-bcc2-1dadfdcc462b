"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import Link from "next/link";
import { Heart, Images } from "lucide-react";

export default function ReferencesPage() {
  const navItems = [
    { name: "Startseite", id: "hero" },
    { name: "Über uns", id: "about" },
    { name: "Leistungen", id: "services" },
    { name: "Referenzen", id: "references" },
    { name: "Kontakt", id: "contact" },
  ];

  const footerColumns = [
    {
      items: [
        { label: "Startseite", href: "/" },
        { label: "Über uns", href: "/about" },
        { label: "Leistungen", href: "/services" },
        { label: "Referenzen", href: "/references" },
      ],
    },
    {
      items: [
        { label: "Heizungsbau", href: "/services" },
        { label: "Sanitärinstallation", href: "/services" },
        { label: "Badsanierung", href: "/services" },
        { label: "Erneuerbare Energien", href: "/services" },
      ],
    },
    {
      items: [
        { label: "Kontakt", href: "/contact" },
        { label: "Impressum", href: "#" },
        { label: "Datenschutz", href: "#" },
        { label: "Allgemeine Geschäftsbedingungen", href: "#" },
      ],
    },
    {
      items: [
        { label: "Telefon: +49 35828 72999", href: "tel:+493582872999" },
        { label: "E-Mail: info@weinhold-haustechnik.de", href: "mailto:info@weinhold-haustechnik.de" },
        { label: "Dorfstraße 34, 02894 Reichenbach", href: "#" },
        { label: "Öffnungszeiten: Mo–Fr 7:00–17:00", href: "#" },
      ],
    },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeLargeTitles"
      background="noise"
      cardStyle="subtle-shadow"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="Weinhold Haustechnik" navItems={navItems} />
      </div>

      <div id="references" data-section="references">
        <ProductCardTwo
          title="Referenzen & Projekte"
          description="Einblick in unsere realisierte Projekte. Von modernen Heizungsanlagen bis zu exklusiven Badgestaltungen."
          tag="Unsere Arbeiten"
          tagIcon={Images}
          tagAnimation="slide-up"
          products={[
            {
              id: "1",
              brand: "Heizungssanierung",
              name: "Einfamilienhaus Reichenbach",
              price: "Gasheizung → Wärmepumpe",
              rating: 5,
              reviewCount: "Neuanlage 2024",
              imageSrc:
                "http://img.b2bpic.net/free-photo/abstract-minimal-background-with-floor_23-2149207724.jpg?_wi=2",
              imageAlt: "Moderne Wärmepumpenanlage",
            },
            {
              id: "2",
              brand: "Badsanierung",
              name: "Luxusbad in Görlitz",
              price: "Komplettumbau",
              rating: 5,
              reviewCount: "Projekt 2024",
              imageSrc:
                "http://img.b2bpic.net/free-photo/still-life-soap-with-brush_23-2150829651.jpg?_wi=2",
              imageAlt: "Modernes Designer-Badezimmer",
            },
            {
              id: "3",
              brand: "Solarthermie",
              name: "Einfamilienhaus Bautzen",
              price: "Heizung + Warmwasser",
              rating: 5,
              reviewCount: "Installation 2023",
              imageSrc:
                "http://img.b2bpic.net/free-photo/view-water-tank-storage_23-2151748232.jpg?_wi=2",
              imageAlt: "Solarthermie-Panels auf Hausdach",
            },
            {
              id: "4",
              brand: "Neubauprojekt",
              name: "Mehrfamilienhaus Löbau",
              price: "Komplett-Ausstattung",
              rating: 5,
              reviewCount: "Projekt 2023",
              imageSrc:
                "http://img.b2bpic.net/free-photo/modern-design-stone-building_23-2148252734.jpg?_wi=2",
              imageAlt: "Neubauprojekt mit modernen Systemen",
            },
            {
              id: "5",
              brand: "Badsanierung",
              name: "Barrierefreies Bad Niesky",
              price: "Altersgerechte Umgestaltung",
              rating: 5,
              reviewCount: "Sanierung 2023",
              imageSrc:
                "http://img.b2bpic.net/free-photo/irritated-wife-kitchen-because-disagreement-with-disabled-husband-wheelchair-disabled-paralyzed-handicapped-man-with-walking-disability-integrating-after-accident_482257-10627.jpg?_wi=2",
              imageAlt: "Barrierefreies Badezimmer",
            },
            {
              id: "6",
              brand: "Sanitärinstallation",
              name: "Renovierung Altbau Sohland",
              price: "Rohrleitungserneuerung",
              rating: 5,
              reviewCount: "Modernisierung 2024",
              imageSrc:
                "http://img.b2bpic.net/free-photo/construction-site-with-metal-fence_23-2148254071.jpg?_wi=2",
              imageAlt: "Erneuerte Sanitärleitungen",
            },
          ]}
          gridVariant="bento-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Kundenbewertungen"
          description="Das vertrauen unsere Kunden – Erfahrungen aus der Oberlausitz."
          tag="Kundenstimmen"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",
              title: "Professionelle Heizungssanierung",
              quote:
                "Weinhold Haustechnik hat unsere alte Ölheizung durch eine moderne Wärmepumpe ersetzt. Alles lief reibungslos ab, und wir sparen jetzt deutlich bei den Heizkosten. Sehr kompetentes und freundliches Team!",
              name: "Thomas Müller",
              role: "Hausbesitzer, Reichenbach",
              imageSrc:
                "http://img.b2bpic.net/free-photo/optimistic-cheerful-european-male-clenches-fists-with-triumph-celebrates-his-success-work-had-friendly-smile-dressed-white-shirt-poses-indoor-successful-businessman-gestures-indoor_176532-6514.jpg?_wi=3",
              imageAlt: "Thomas Müller",
            },
            {
              id: "2",
              title: "Traumhaftes Badezimmer",
              quote:
                "Wir wollten unser Badezimmer komplett modernisieren. Das Team von Weinhold hat unsere Vorstellungen perfekt umgesetzt. Handwerklich einwandfrei, pünktlich und fair in der Kalkulation. Können wir nur empfehlen!",
              name: "Katrin & Stefan Hoffmann",
              role: "Bauherren, Görlitz",
              imageSrc:
                "http://img.b2bpic.net/free-photo/helping-wife_1098-13520.jpg?_wi=3",
              imageAlt: "Katrin & Stefan Hoffmann",
            },
            {
              id: "3",
              title: "Zuverlässiger Sanitärservice",
              quote:
                "Bei einem Rohbruch haben wir sofort Weinhold Haustechnik angerufen. Sie sind kurzfristig gekommen und haben das Problem professionell gelöst. Schnell, kompetent und freundlich – genau das, was man sich wünscht.",
              name: "Petra Wagner",
              role: "Hausbesitzerin, Bautzen",
              imageSrc:
                "http://img.b2bpic.net/free-photo/delicious-coffee-drunk-morning_1157-45388.jpg?_wi=3",
              imageAlt: "Petra Wagner",
            },
            {
              id: "4",
              title: "Solarthermie-Profis",
              quote:
                "Wir haben uns für eine Solarthermianlage entschieden und beraten lassen. Die Expertise und Beratung waren hervorragend. Installation war perfekt, und die Anlage läuft seit Monaten einwandfrei. Sehr zufrieden!",
              name: "Michael Richter",
              role: "Umweltbewusster Hausbesitzer, Löbau",
              imageSrc:
                "http://img.b2bpic.net/free-photo/portrait-man-drinking-coffee-construction-side_329181-3771.jpg?_wi=2",
              imageAlt: "Michael Richter",
            },
            {
              id: "5",
              title: "Neubau-Komplettausstattung",
              quote:
                "Für unser neues Mehrfamilienhaus haben wir Weinhold Haustechnik mit der Komplettausstattung betraut. Koordination, Qualität und Termintreue waren ausgezeichnet. Können sich unsere Mieter nur freuen!",
              name: "Bernd Krawczyk",
              role: "Investor & Bauträger, Niesky",
              imageSrc:
                "http://img.b2bpic.net/free-photo/happy-builder-hardhat_1398-1726.jpg?_wi=2",
              imageAlt: "Bernd Krawczyk",
            },
            {
              id: "6",
              title: "Altersgerechte Umgestaltung",
              quote:
                "Wir wollten unser Badezimmer barrierefrei umbauen. Weinhold Haustechnik hat das mit großem Verständnis und Sorgfalt gemacht. Jetzt fühlen wir uns sicher und wohnen angenehm. Herzlichen Dank!",
              name: "Gerda & Klaus Seifert",
              role: "Senioren, Sohland am Rotstein",
              imageSrc:
                "http://img.b2bpic.net/free-photo/paralysied-senior-wife-wheelchair-working-tablet-computer-showing-husband-her-project-sitting-kitchen-disabled-handicapped-old-elderly-person-using-modern-communication-online-internet-w_482257-10761.jpg?_wi=2",
              imageAlt: "Gerda & Klaus Seifert",
            },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis logoText="Weinhold Haustechnik" columns={footerColumns} />
      </div>
    </ThemeProvider>
  );
}
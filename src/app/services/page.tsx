"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import Link from "next/link";
import {
  Flame,
  Droplets,
  Hammer,
  Sun,
  Wrench,
  ClipboardList,
  Zap,
  TrendingUp,
  Phone,
} from "lucide-react";

export default function ServicesPage() {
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

      <div id="services" data-section="services">
        <FeatureBorderGlow
          title="Unsere Leistungen"
          description="Umfassende Lösungen für Ihre Haustechnik – von klassischer Heizung bis zu modernen erneuerbaren Energiesystemen."
          tag="Spezialist für SHK"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              icon: Flame,
              title: "Heizungsbau",
              description:
                "Installation und Austausch moderner Heizsysteme. Beratung zu energieeffizienten Lösungen und Heizungsoptimierung für Ihren Betrieb.",
            },
            {
              icon: Droplets,
              title: "Sanitärinstallation",
              description:
                "Trinkwasserinstallation und Abwasserleitungen. Professionelle Arbeit für Neubau- und Sanierungsprojekte aller Art.",
            },
            {
              icon: Hammer,
              title: "Badsanierung",
              description:
                "Komplettbäder, barrierefreie Bäder und modernes Baddesign. Von der Planung bis zur perfekten Umsetzung.",
            },
            {
              icon: Sun,
              title: "Erneuerbare Energien",
              description:
                "Solarthermie, Biomasse und energieeffiziente Systeme. Nachhaltige Lösungen für die Zukunft.",
            },
            {
              icon: Wrench,
              title: "Energieberatung",
              description:
                "Fachkundige Beratung zur Reduzierung von Heizkosten und zur Optimierung Ihrer Anlage.",
            },
            {
              icon: ClipboardList,
              title: "Wartung & Service",
              description:
                "Regelmäßige Wartung und schneller Service für Ihre Haustechnik. Verlässlichkeit auf die Sie zählen können.",
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardSeven
          title="Unsere Erfolgsgeschichte"
          description="Zahlen, die für Qualität und Vertrauen sprechen."
          tag="Kennzahlen"
          tagIcon={TrendingUp}
          tagAnimation="slide-up"
          metrics={[
            {
              id: "1",
              value: "30+",
              title: "Jahre Erfahrung im SHK-Handwerk",
              items: [
                "Gegründet 1992",
                "Zweite Generation Meisterbetrieb",
                "Kontinuierliche Modernisierung",
              ],
            },
            {
              id: "2",
              value: "5",
              title: "Regionen in der Oberlausitz",
              items: [
                "Reichenbach & Sohland am Rotstein",
                "Görlitz",
                "Löbau",
                "Bautzen",
                "Niesky",
              ],
            },
            {
              id: "3",
              value: "100%",
              title: "Meisterbetrieb Qualitätsstandard",
              items: [
                "Professionelle Umsetzung",
                "Energieeffiziente Systeme",
                "Kundenorientierter Service",
              ],
            },
            {
              id: "4",
              value: "500+",
              title: "Zufriedene Kunden in der Region",
              items: [
                "Wohnhäuser & Neubauten",
                "Sanierungsprojekte",
                "Gewerbeobjekte",
              ],
            },
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          faqs={[
            {
              id: "1",
              title: "Telefonische Beratung",
              content:
                "<strong>Telefon:</strong> +49 35828 72999<br/>Mo–Fr: 7:00–17:00 Uhr, Sa nach Vereinbarung",
            },
            {
              id: "2",
              title: "Kontaktformular",
              content:
                "Füllen Sie unser Online-Formular aus, und wir melden uns schnellstmöglich bei Ihnen zurück – innerhalb von 24 Stunden.",
            },
            {
              id: "3",
              title: "Beratungstermin vor Ort",
              content:
                "Für komplexere Projekte vereinbaren wir gerne einen kostenfreien Besichtigungstermin bei Ihnen vor Ort in der Oberlausitz.",
            },
            {
              id: "4",
              title: "Notfalldienst",
              content:
                "Bei Heizungs- oder Sanitärnothällen erreichen Sie unseren Notfalldienst unter +49 35828 72999 auch außerhalb der normalen Geschäftszeiten.",
            },
          ]}
          ctaTitle="Kontaktieren Sie uns noch heute"
          ctaDescription="Für eine unverbindliche Beratung oder ein Angebot – kontaktieren Sie uns. Wir freuen uns auf Sie!"
          ctaButton={{ text: "Jetzt anrufen", href: "tel:+493582872999" }}
          ctaIcon={Phone}
          useInvertedBackground={true}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis logoText="Weinhold Haustechnik" columns={footerColumns} />
      </div>
    </ThemeProvider>
  );
}
"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Phone } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
  const navItems = [
    { name: "Startseite", id: "/" },
    { name: "Über uns", id: "/about" },
    { name: "Leistungen", id: "/services" },
    { name: "Referenzen", id: "/references" },
    { name: "Kontakt", id: "/contact" },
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
        <NavbarStyleApple
          brandName="Weinhold Haustechnik"
          navItems={navItems.map((item) => ({
            name: item.name,
            id: item.id,
          }))}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          faqs={[
            {
              id: "1",
              title: "Telefonische Beratung",
              content: "<strong>Telefon:</strong> +49 35828 72999<br/>Mo–Fr: 7:00–17:00 Uhr, Sa nach Vereinbarung",
            },
            {
              id: "2",
              title: "Kontaktformular",
              content: "Füllen Sie unser Online-Formular aus, und wir melden uns schnellstmöglich bei Ihnen zurück – innerhalb von 24 Stunden.",
            },
            {
              id: "3",
              title: "Beratungstermin vor Ort",
              content: "Für komplexere Projekte vereinbaren wir gerne einen kostenfreien Besichtigungstermin bei Ihnen vor Ort in der Oberlausitz.",
            },
            {
              id: "4",
              title: "Notfalldienst",
              content: "Bei Heizungs- oder Sanitärnothällen erreichen Sie unseren Notfalldienst unter +49 35828 72999 auch außerhalb der normalen Geschäftszeiten.",
            },
          ]}
          ctaTitle="Kontaktieren Sie uns noch heute"
          ctaDescription="Für eine unverbindliche Beratung oder ein Angebot – kontaktieren Sie uns. Wir freuen uns auf Sie!"
          ctaButton={{
            text: "Jetzt anrufen",
            href: "tel:+493582872999",
          }}
          ctaIcon={Phone}
          useInvertedBackground={true}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Weinhold Haustechnik"
          columns={footerColumns}
        />
      </div>
    </ThemeProvider>
  );
}
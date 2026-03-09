"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Shield, Zap, Heart } from "lucide-react";

export default function AboutPage() {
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
          navItems={[
            { name: "Startseite", id: "/" },
            { name: "Über uns", id: "/about" },
            { name: "Leistungen", id: "/" },
            { name: "Referenzen", id: "/" },
            { name: "Kontakt", id: "/" }
          ]}
        />
      </div>

      <div id="about-main" data-section="about-main">
        <MediaAbout
          title="Unsere Unternehmensgeschichte"
          description="Weinhold Haustechnik wurde 1992 gegründet und ist heute ein etablierter Meisterbetrieb in zweiter Generation. Als familiengeführtes Unternehmen mit Sitz in Reichenbach OT Sohland am Rotstein bedienen wir Hausbesitzer und Bauherren in der gesamten Oberlausitz – von Reichenbach über Görlitz, Löbau, Bautzen bis Niesky. Unsere Leidenschaft für handwerkliche Qualität und Kundenzufriedenheit ist seit über 30 Jahren der Grundpfeiler unseres Erfolgs."
          tag="Unser Unternehmen"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Unsere Leistungen", href: "/" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15693.jpg?_wi=2"
          imageAlt="Unser Meister-Team in der Werkstatt"
          useInvertedBackground={true}
        />
      </div>

      <div id="about-values" data-section="about-values">
        <FeatureBorderGlow
          title="Unsere Werte & Prinzipien"
          description="Diese Grundsätze leiten uns in allem, was wir tun."
          tag="Unternehmenskultur"
          tagIcon={Zap}
          tagAnimation="slide-up"
          features={[
            {
              icon: Shield,
              title: "Vertrauen & Zuverlässigkeit",
              description: "Wir halten Termine ein, arbeiten transparent und sind immer erreichbar. Vertrauen ist das Fundament unserer Kundenbeziehungen."
            },
            {
              icon: Zap,
              title: "Handwerkliche Exzellenz",
              description: "Qualität ist für uns nicht verhandelbar. Jedes Projekt wird mit Sorgfalt, Kompetenz und Innovation durchgeführt."
            },
            {
              icon: Shield,
              title: "Nachhaltigkeit & Effizienz",
              description: "Wir bevorzugen zukunftssichere Lösungen: Energieeffiziente Systeme, erneuerbare Energien und umweltfreundliche Praktiken."
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="about-testimonials" data-section="about-testimonials">
        <TestimonialCardTen
          title="Was Kunden über uns sagen"
          description="Erfahren Sie, warum Hausbesitzer und Bauherren Weinhold Haustechnik vertrauen."
          tag="Kundenstimmen"
          tagIcon={Heart}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          testimonials={[
            {
              id: "1",
              title: "Professionelle Heizungssanierung",
              quote: "Weinhold Haustechnik hat unsere alte Ölheizung durch eine moderne Wärmepumpe ersetzt. Alles lief reibungslos ab, und wir sparen jetzt deutlich bei den Heizkosten. Sehr kompetentes und freundliches Team!",
              name: "Thomas Müller",
              role: "Hausbesitzer, Reichenbach",
              imageSrc: "http://img.b2bpic.net/free-photo/optimistic-cheerful-european-male-clenches-fists-with-triumph-celebrates-his-success-work-had-friendly-smile-dressed-white-shirt-poses-indoor-successful-businessman-gestures-indoor_176532-6514.jpg?_wi=2",
              imageAlt: "Thomas Müller"
            },
            {
              id: "2",
              title: "Traumhaftes Badezimmer",
              quote: "Wir wollten unser Badezimmer komplett modernisieren. Das Team von Weinhold hat unsere Vorstellungen perfekt umgesetzt. Handwerklich einwandfrei, pünktlich und fair in der Kalkulation. Können wir nur empfehlen!",
              name: "Katrin & Stefan Hoffmann",
              role: "Bauherren, Görlitz",
              imageSrc: "http://img.b2bpic.net/free-photo/helping-wife_1098-13520.jpg?_wi=2",
              imageAlt: "Katrin & Stefan Hoffmann"
            },
            {
              id: "3",
              title: "Zuverlässiger Sanitärservice",
              quote: "Bei einem Rohbruch haben wir sofort Weinhold Haustechnik angerufen. Sie sind kurzfristig gekommen und haben das Problem professionell gelöst. Schnell, kompetent und freundlich – genau das, was man sich wünscht.",
              name: "Petra Wagner",
              role: "Hausbesitzerin, Bautzen",
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-coffee-drunk-morning_1157-45388.jpg?_wi=2",
              imageAlt: "Petra Wagner"
            }
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Weinhold Haustechnik"
          columns={[
            {
              items: [
                { label: "Startseite", href: "/" },
                { label: "Über uns", href: "/about" },
                { label: "Leistungen", href: "/" },
                { label: "Referenzen", href: "/" }
              ]
            },
            {
              items: [
                { label: "Heizungsbau", href: "/" },
                { label: "Sanitärinstallation", href: "/" },
                { label: "Badsanierung", href: "/" },
                { label: "Erneuerbare Energien", href: "/" }
              ]
            },
            {
              items: [
                { label: "Kontakt", href: "/" },
                { label: "Impressum", href: "#" },
                { label: "Datenschutz", href: "#" },
                { label: "Allgemeine Geschäftsbedingungen", href: "#" }
              ]
            },
            {
              items: [
                { label: "Telefon: +49 35828 72999", href: "tel:+493582872999" },
                { label: "E-Mail: info@weinhold-haustechnik.de", href: "mailto:info@weinhold-haustechnik.de" },
                { label: "Dorfstraße 34, 02894 Reichenbach", href: "#" },
                { label: "Öffnungszeiten: Mo–Fr 7:00–17:00", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
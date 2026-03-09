"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboardRotatedCarousel from "@/components/sections/hero/HeroBillboardRotatedCarousel";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FeatureBorderGlow from "@/components/sections/feature/featureBorderGlow/FeatureBorderGlow";
import MetricCardSeven from "@/components/sections/metrics/MetricCardSeven";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardTen from "@/components/sections/testimonial/TestimonialCardTen";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Shield, Zap, Flame, Droplets, Hammer, Sun, Wrench, ClipboardList, TrendingUp, Images, Heart } from "lucide-react";

export default function HomePage() {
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
            { name: "Startseite", id: "hero" },
            { name: "Über uns", id: "about" },
            { name: "Leistungen", id: "services" },
            { name: "Referenzen", id: "references" },
            { name: "Kontakt", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Moderne Heiztechnik & Bäder vom Meisterbetrieb"
          description="Ihr Partner für Heizungsbau, Sanitärinstallation und energieeffiziente Haustechnik in der Oberlausitz. Über 30 Jahre Erfahrung im handwerklichen Qualitätsservice."
          tag="Meisterbetrieb seit 1992"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Beratung anfragen", href: "#contact" },
            { text: "Mehr erfahren", href: "#about" }
          ]}
          buttonAnimation="blur-reveal"
          background={{ variant: "noise" }}
          carouselItems={[
            {
              id: "hero-1",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-near-heater_23-2149284103.jpg",
              imageAlt: "Moderne Heizungsanlage"
            },
            {
              id: "hero-2",
              imageSrc: "http://img.b2bpic.net/free-photo/young-woman-standing-by-bathtub-before-taking-bath_23-2149239348.jpg",
              imageAlt: "Modernes Badezimmer"
            },
            {
              id: "hero-3",
              imageSrc: "http://img.b2bpic.net/free-photo/male-plumber-working-fix-problems-client-s-house_23-2150990703.jpg",
              imageAlt: "Handwerker Heizungstechniker Installation Arbeit"
            },
            {
              id: "hero-4",
              imageSrc: "http://img.b2bpic.net/free-photo/front-view-eco-friendly-wind-power-project_23-2148847769.jpg",
              imageAlt: "Solarthermie Panels Dach Nachhaltigkeit"
            },
            {
              id: "hero-5",
              imageSrc: "http://img.b2bpic.net/free-photo/neon-robot-vacuum-cleaner_23-2151349280.jpg",
              imageAlt: "Luxuriöses Badezimmer"
            },
            {
              id: "hero-6",
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-team-working-together_23-2148920570.jpg",
              imageAlt: "Erneuerbare Energien"
            }
          ]}
          autoPlay={true}
          autoPlayInterval={5000}
          ariaLabel="Startseite Hero Section"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="30 Jahre Handwerkskunst & Innovation"
          description="Weinhold Haustechnik ist ein familiengeführter Meisterbetrieb, der 1992 gegründet wurde und heute in zweiter Generation tätig ist. Mit Sitz in Reichenbach OT Sohland am Rotstein sind wir Ihr zuverlässiger Partner für Heizungsbau, Sanitärinstallation und moderne Haustechnik in der gesamten Oberlausitz – von Reichenbach über Görlitz bis Bautzen."
          tag="Unser Unternehmen"
          tagIcon={Shield}
          tagAnimation="slide-up"
          buttons={[
            { text: "Unsere Leistungen", href: "#services" }
          ]}
          buttonAnimation="blur-reveal"
          imageSrc="http://img.b2bpic.net/free-photo/close-up-experienced-carpenter-his-younger-employee_329181-15693.jpg?_wi=1"
          imageAlt="Unser Meister-Team in der Werkstatt"
          useInvertedBackground={true}
        />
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
              description: "Installation und Austausch moderner Heizsysteme. Beratung zu energieeffizienten Lösungen und Heizungsoptimierung für Ihren Betrieb."
            },
            {
              icon: Droplets,
              title: "Sanitärinstallation",
              description: "Trinkwasserinstallation und Abwasserleitungen. Professionelle Arbeit für Neubau- und Sanierungsprojekte aller Art."
            },
            {
              icon: Hammer,
              title: "Badsanierung",
              description: "Komplettbäder, barrierefreie Bäder und modernes Baddesign. Von der Planung bis zur perfekten Umsetzung."
            },
            {
              icon: Sun,
              title: "Erneuerbare Energien",
              description: "Solarthermie, Biomasse und energieeffiziente Systeme. Nachhaltige Lösungen für die Zukunft."
            },
            {
              icon: Wrench,
              title: "Energieberatung",
              description: "Fachkundige Beratung zur Reduzierung von Heizkosten und zur Optimierung Ihrer Anlage."
            },
            {
              icon: ClipboardList,
              title: "Wartung & Service",
              description: "Regelmäßige Wartung und schneller Service für Ihre Haustechnik. Verlässlichkeit auf die Sie zählen können."
            }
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
                "Kontinuierliche Modernisierung"
              ]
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
                "Niesky"
              ]
            },
            {
              id: "3",
              value: "100%",
              title: "Meisterbetrieb Qualitätsstandard",
              items: [
                "Professionelle Umsetzung",
                "Energieeffiziente Systeme",
                "Kundenorientierter Service"
              ]
            },
            {
              id: "4",
              value: "500+",
              title: "Zufriedene Kunden in der Region",
              items: [
                "Wohnhäuser & Neubauten",
                "Sanierungsprojekte",
                "Gewerbeobjekte"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="references" data-section="references">
        <ProductCardTwo
          products={[
            {
              id: "1",
              brand: "Heizungssanierung",
              name: "Einfamilienhaus Reichenbach",
              price: "Gasheizung → Wärmepumpe",
              rating: 5,
              reviewCount: "Neuanlage 2024",
              imageSrc: "http://img.b2bpic.net/free-photo/abstract-minimal-background-with-floor_23-2149207724.jpg?_wi=1",
              imageAlt: "Moderne Wärmepumpenanlage"
            },
            {
              id: "2",
              brand: "Badsanierung",
              name: "Luxusbad in Görlitz",
              price: "Komplettumbau",
              rating: 5,
              reviewCount: "Projekt 2024",
              imageSrc: "http://img.b2bpic.net/free-photo/still-life-soap-with-brush_23-2150829651.jpg?_wi=1",
              imageAlt: "Modernes Designer-Badezimmer"
            },
            {
              id: "3",
              brand: "Solarthermie",
              name: "Einfamilienhaus Bautzen",
              price: "Heizung + Warmwasser",
              rating: 5,
              reviewCount: "Installation 2023",
              imageSrc: "http://img.b2bpic.net/free-photo/view-water-tank-storage_23-2151748232.jpg?_wi=1",
              imageAlt: "Solarthermie-Panels auf Hausdach"
            },
            {
              id: "4",
              brand: "Neubauprojekt",
              name: "Mehrfamilienhaus Löbau",
              price: "Komplett-Ausstattung",
              rating: 5,
              reviewCount: "Projekt 2023",
              imageSrc: "http://img.b2bpic.net/free-photo/modern-design-stone-building_23-2148252734.jpg?_wi=1",
              imageAlt: "Neubauprojekt mit modernen Systemen"
            },
            {
              id: "5",
              brand: "Badsanierung",
              name: "Barrierefreies Bad Niesky",
              price: "Altersgerechte Umgestaltung",
              rating: 5,
              reviewCount: "Sanierung 2023",
              imageSrc: "http://img.b2bpic.net/free-photo/irritated-wife-kitchen-because-disagreement-with-disabled-husband-wheelchair-disabled-paralyzed-handicapped-man-with-walking-disability-integrating-after-accident_482257-10627.jpg?_wi=1",
              imageAlt: "Barrierefreies Badezimmer"
            },
            {
              id: "6",
              brand: "Sanitärinstallation",
              name: "Renovierung Altbau Sohland",
              price: "Rohrleitungserneuerung",
              rating: 5,
              reviewCount: "Modernisierung 2024",
              imageSrc: "http://img.b2bpic.net/free-photo/construction-site-with-metal-fence_23-2148254071.jpg?_wi=1",
              imageAlt: "Erneuerte Sanitärleitungen"
            }
          ]}
          title="Referenzen & Projekte"
          description="Einblick in unsere realisierte Projekte. Von modernen Heizungsanlagen bis zu exklusiven Badgestaltungen."
          tag="Unsere Arbeiten"
          tagIcon={Images}
          tagAnimation="slide-up"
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
              quote: "Weinhold Haustechnik hat unsere alte Ölheizung durch eine moderne Wärmepumpe ersetzt. Alles lief reibungslos ab, und wir sparen jetzt deutlich bei den Heizkosten. Sehr kompetentes und freundliches Team!",
              name: "Thomas Müller",
              role: "Hausbesitzer, Reichenbach",
              imageSrc: "http://img.b2bpic.net/free-photo/optimistic-cheerful-european-male-clenches-fists-with-triumph-celebrates-his-success-work-had-friendly-smile-dressed-white-shirt-poses-indoor-successful-businessman-gestures-indoor_176532-6514.jpg?_wi=1",
              imageAlt: "Thomas Müller"
            },
            {
              id: "2",
              title: "Traumhaftes Badezimmer",
              quote: "Wir wollten unser Badezimmer komplett modernisieren. Das Team von Weinhold hat unsere Vorstellungen perfekt umgesetzt. Handwerklich einwandfrei, pünktlich und fair in der Kalkulation. Können wir nur empfehlen!",
              name: "Katrin & Stefan Hoffmann",
              role: "Bauherren, Görlitz",
              imageSrc: "http://img.b2bpic.net/free-photo/helping-wife_1098-13520.jpg?_wi=1",
              imageAlt: "Katrin & Stefan Hoffmann"
            },
            {
              id: "3",
              title: "Zuverlässiger Sanitärservice",
              quote: "Bei einem Rohbruch haben wir sofort Weinhold Haustechnik angerufen. Sie sind kurzfristig gekommen und haben das Problem professionell gelöst. Schnell, kompetent und freundlich – genau das, was man sich wünscht.",
              name: "Petra Wagner",
              role: "Hausbesitzerin, Bautzen",
              imageSrc: "http://img.b2bpic.net/free-photo/delicious-coffee-drunk-morning_1157-45388.jpg?_wi=1",
              imageAlt: "Petra Wagner"
            },
            {
              id: "4",
              title: "Solarthermie-Profis",
              quote: "Wir haben uns für eine Solarthermianlage entschieden und beraten lassen. Die Expertise und Beratung waren hervorragend. Installation war perfekt, und die Anlage läuft seit Monaten einwandfrei. Sehr zufrieden!",
              name: "Michael Richter",
              role: "Umweltbewusster Hausbesitzer, Löbau",
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-drinking-coffee-construction-side_329181-3771.jpg?_wi=1",
              imageAlt: "Michael Richter"
            },
            {
              id: "5",
              title: "Neubau-Komplettausstattung",
              quote: "Für unser neues Mehrfamilienhaus haben wir Weinhold Haustechnik mit der Komplettausstattung betraut. Koordination, Qualität und Termintreue waren ausgezeichnet. Können sich unsere Mieter nur freuen!",
              name: "Bernd Krawczyk",
              role: "Investor & Bauträger, Niesky",
              imageSrc: "http://img.b2bpic.net/free-photo/happy-builder-hardhat_1398-1726.jpg?_wi=1",
              imageAlt: "Bernd Krawczyk"
            },
            {
              id: "6",
              title: "Altersgerechte Umgestaltung",
              quote: "Wir wollten unser Badezimmer barrierefrei umbauen. Weinhold Haustechnik hat das mit großem Verständnis und Sorgfalt gemacht. Jetzt fühlen wir uns sicher und wohnen angenehm. Herzlichen Dank!",
              name: "Gerda & Klaus Seifert",
              role: "Senioren, Sohland am Rotstein",
              imageSrc: "http://img.b2bpic.net/free-photo/paralysied-senior-wife-wheelchair-working-tablet-computer-showing-husband-her-project-sitting-kitchen-disabled-handicapped-old-elderly-person-using-modern-communication-online-internet-w_482257-10761.jpg?_wi=1",
              imageAlt: "Gerda & Klaus Seifert"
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
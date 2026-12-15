import type { Metadata } from "next";
import { Bebas_Neue, Great_Vibes, Instrument_Serif, Outfit } from "next/font/google";
import { Footer } from "@/components/footer";
import { Nav, TicketBar } from "@/components/nav";
import { event } from "@/lib/content";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const instrument = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
});

const script = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
});

const title = "Uncle Peejaay's Pop Up";
const description =
  "A theater arts and music experience at the National Theatre, Lagos. Saturday 13 March 2027, 4PM. Curated by YOO KUZYYY.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: ["/hero.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/hero.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  name: event.name,
  description,
  startDate: "2027-03-13T16:00:00+01:00",
  telephone: event.phone,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: "/hero.jpg",
  location: {
    "@type": "Place",
    name: `${event.venue}, ${event.room}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
  },
  performer: {
    "@type": "Person",
    name: "Uncle Peejaay",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${bebas.variable} ${instrument.variable} ${script.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain" aria-hidden="true" />
        <Nav />
        {children}
        <Footer />
        <TicketBar />
      </body>
    </html>
  );
}

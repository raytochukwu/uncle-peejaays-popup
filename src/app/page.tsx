import { Experience } from "@/components/experience";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { TicketPass } from "@/components/ticket-pass";
import { Venue } from "@/components/venue";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <Experience />
      <TicketPass />
      <Gallery />
      <Venue />
    </main>
  );
}

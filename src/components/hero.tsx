import Image from "next/image";
import { event } from "@/lib/content";
import { TicketLink } from "@/components/ticket-link";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span />
            Curated by {event.curator}
          </p>
          <h1>
            <span>Uncle</span>
            <span>Peejaay&apos;s</span>
            <em>Pop Up</em>
          </h1>
          <p className="hero-kicker">{event.kicker}</p>

          <dl className="hero-facts">
            <div>
              <dt>Saturday</dt>
              <dd>13 March 2027</dd>
            </div>
            <div>
              <dt>Show</dt>
              <dd>{event.time}</dd>
            </div>
            <div>
              <dt>Venue</dt>
              <dd>National Theatre, Lagos</dd>
            </div>
          </dl>

          <div className="hero-actions">
            <TicketLink className="btn">
              Get tickets <span className="arrow">→</span>
            </TicketLink>
            <a className="btn btn-ghost" href="#gallery">
              Last experience
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="poster-shell">
            <Image
              src="/hero.jpg"
              alt="Uncle Peejaay at the decks in front of the National Theatre. Poster for Uncle Peejaay's Pop Up, Saturday 13 March 2027 at 5PM."
              width={819}
              height={1024}
              priority
              sizes="(max-width: 900px) 88vw, 540px"
              className="poster"
            />
            <div className="poster-sheen" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

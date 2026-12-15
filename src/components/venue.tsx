import { event } from "@/lib/content";
import { TicketLink } from "@/components/ticket-link";

export function Venue() {
  return (
    <section className="venue" id="venue">
      <div className="wrap venue-grid">
        <div>
          <p className="eyebrow">
            <span />
            04 — The room
          </p>
          <h2>
            The National
            <br />
            Theatre.
          </h2>
          <p className="venue-copy">
            The first edition takes the {event.room} in Lagos. An iconic house,
            used here as a theatre, a dancefloor, and a stage at the same time.
          </p>
          <p className="venue-when">
            {event.dateLabel}
            <br />
            {event.time}
          </p>
          <a className="btn btn-ghost" href={event.mapsUrl} target="_blank" rel="noopener noreferrer">
            Open in Maps <span className="arrow">→</span>
          </a>
        </div>
        <div className="arch" aria-hidden="true">
          <svg viewBox="0 0 640 420" fill="none">
            <path
              d="M40 390 V230 C40 110 150 40 320 40 C490 40 600 110 600 230 V390"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M90 390 V240 C90 145 180 86 320 86 C460 86 550 145 550 240 V390"
              stroke="currentColor"
              strokeWidth="1.2"
            />
            <path d="M150 390 V250 H210 V390" stroke="currentColor" strokeWidth="1" />
            <path d="M250 390 V250 H310 V390" stroke="currentColor" strokeWidth="1" />
            <path d="M330 390 V250 H390 V390" stroke="currentColor" strokeWidth="1" />
            <path d="M430 390 V250 H490 V390" stroke="currentColor" strokeWidth="1" />
            <path d="M40 390 H600" stroke="currentColor" strokeWidth="1.4" />
            <circle cx="320" cy="168" r="18" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <p>
            {event.venue}
            <span>Iganmu, {event.city}</span>
          </p>
        </div>
      </div>

      <div className="finale">
        <div className="wrap finale-inner">
          <p className="finale-script">See you in the bowl</p>
          <h2>
            Saturday.
            <br />
            Four o&apos;clock.
          </h2>
          <p>National Theatre, Lagos. One night.</p>
          <TicketLink className="btn btn-dark">
            Get tickets <span className="arrow">→</span>
          </TicketLink>
        </div>
      </div>
    </section>
  );
}

import { event, socials } from "@/lib/content";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-mark">Uncle Peejaay&apos;s Pop Up</p>
          <p className="footer-kicker">{event.kicker}</p>
        </div>
        <div>
          <p className="footer-label">Curated by</p>
          <p>{event.curator}</p>
        </div>
        <div>
          <p className="footer-label">Follow</p>
          <ul>
            {socials.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-label">Contact</p>
          <p>
            <a href={`tel:${event.phone}`}>{event.phoneDisplay}</a>
          </p>
        </div>
        <div>
          <p className="footer-label">Night</p>
          <p>
            {event.dateShort}
            <br />
            {event.time}
            <br />
            {event.city}
          </p>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>© Uncle Peejaay&apos;s Pop Up</span>
        <span>Lagos</span>
      </div>
    </footer>
  );
}

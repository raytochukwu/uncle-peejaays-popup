import { event, pillars } from "@/lib/content";

export function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span />
            01 — The night
          </p>
          <p className="section-aside">Curated by {event.curator}</p>
        </div>

        <div className="experience-top">
          <h2>
            A room that
            <br />
            becomes a stage.
          </h2>
          <blockquote>
            Not just another night out. A show built around spectacle, music,
            and the art of holding a room.
          </blockquote>
        </div>

        <div className="experience-grid">
          <div className="experience-copy">
            <p>
              Uncle Peejaay&apos;s Pop Up is a curated live experience. Theatre
              arts, DJ mixes, live music, and the people in the room meet in
              one immersive show.
            </p>
            <p>
              It is designed to feel intimate, and electric. Peejaay is in it
              as a showman: the kind of host who can turn a crowd into part of
              the performance, with a live band or orchestra beside the decks.
            </p>
          </div>
          <ul className="pillars">
            {pillars.map((item) => (
              <li key={item.n}>
                <span>{item.n}</span>
                <strong>{item.title}</strong>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>

        <dl className="statrow">
          <div>
            <dt>Date</dt>
            <dd>
              13 Mar
              <small>2027</small>
            </dd>
          </div>
          <div>
            <dt>Show</dt>
            <dd>
              {event.timeHour}
              <small>{event.timeMeridiem}</small>
            </dd>
          </div>
          <div>
            <dt>Room</dt>
            <dd>
              Main
              <small>Bowl</small>
            </dd>
          </div>
          <div>
            <dt>City</dt>
            <dd>
              Lagos
              <small>Nigeria</small>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

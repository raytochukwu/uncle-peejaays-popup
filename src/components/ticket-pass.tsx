"use client";

import { useRef, type PointerEvent } from "react";
import { event } from "@/lib/content";
import { TicketLink } from "@/components/ticket-link";

export function TicketPass() {
  const ref = useRef<HTMLSpanElement>(null);

  function tilt(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <section className="tickets" id="tickets">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">
            <span />
            02 — Tickets
          </p>
        </div>
        <div className="tickets-top">
          <h2>
            Hold the pass.
            <br />
            Then make it real.
          </h2>
          <p>
            Saturday {event.dateShort}, {event.time}, {event.venue}. Tap the
            pass to stay with the night.
          </p>
        </div>

        <div className="pass-stage">
          <TicketLink
            className="pass"
          >
            <span
              ref={ref}
              className="pass-face"
              onPointerMove={tilt}
              onPointerLeave={reset}
            >
              <span className="pass-main">
                <span className="pass-row">
                  <span className="pass-brand">Uncle Peejaay&apos;s Pop Up</span>
                  <span className="pass-admit">Admit one</span>
                </span>
                <span className="pass-script">Pop Up</span>
                <span className="pass-meta">
                  <span>
                    <small>Date</small>
                    {event.dateShort}
                  </span>
                  <span>
                    <small>Show</small>
                    {event.time}
                  </span>
                  <span>
                    <small>Room</small>
                    {event.room}
                  </span>
                </span>
                <span className="pass-foot">
                  <span className="barcode" aria-hidden="true" />
                  <span className="serial">UP · 130327 · LAGOS</span>
                </span>
              </span>
              <span className="pass-stub">
                <span className="stub-holes" aria-hidden="true" />
                <span className="stub-copy">
                  <span className="stub-label">Get tickets</span>
                  <span className="stub-go">→</span>
                </span>
                <span className="stamp" aria-hidden="true">
                  <span>Lagos</span>
                  <strong>13.03</strong>
                  <span>2027</span>
                </span>
              </span>
            </span>
          </TicketLink>
        </div>
        <p className="tickets-note">One night. The National Theatre, Lagos.</p>
      </div>
    </section>
  );
}

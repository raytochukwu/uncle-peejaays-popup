"use client";

import { useEffect, useState } from "react";
import { TicketLink } from "@/components/ticket-link";
import { event } from "@/lib/content";

const links = [
  { href: "#experience", label: "The night" },
  { href: "#tickets", label: "Tickets" },
  { href: "#gallery", label: "Gallery" },
  { href: "#venue", label: "Venue" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
    return () => {
      document.body.style.overflow = "";
      document.body.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <>
    <header className={`nav ${scrolled || open ? "nav-solid" : ""} ${open ? "nav-open" : ""}`}>
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-mark">UP</span>
        <span className="brand-type">
          Peejaay&apos;s
          <small>Pop Up</small>
        </span>
      </a>

      <nav className="desk-nav" aria-label="Sections">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <TicketLink className="btn btn-small desk-cta">
        Get tickets <span className="arrow">→</span>
      </TicketLink>

      <button
        type="button"
        className={`menu-btn ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <div
        className="progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>

    <div className={`menu ${open ? "is-open" : ""}`} hidden={!open}>
      <p className="menu-kicker">A theater arts and music experience</p>
      <nav aria-label="Mobile">
        {links.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            style={{ animationDelay: `${index * 70}ms` }}
            onClick={() => setOpen(false)}
          >
            <em>0{index + 1}</em>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>
      <p className="menu-meta">
        Saturday 13 March 2027
        <span>{event.timeShort} · National Theatre, Lagos</span>
      </p>
      <TicketLink className="btn menu-cta">
        Get tickets <span className="arrow">→</span>
      </TicketLink>
    </div>
    </>
  );
}

export function TicketBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`ticket-bar ${show ? "is-on" : ""}`}>
      <div>
        <strong>13 Mar · {event.timeShort}</strong>
        <span>National Theatre, Lagos</span>
      </div>
      <TicketLink className="btn btn-small">
        Get tickets <span className="arrow">→</span>
      </TicketLink>
    </div>
  );
}

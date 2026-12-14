"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { gallery, type GalleryItem } from "@/lib/content";

export function Gallery() {
  const scroller = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, scroll: 0, moved: false });
  const photos = gallery.filter((item) => item.src);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((index) =>
          index === null ? index : (index + 1) % photos.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((index) =>
          index === null ? index : (index - 1 + photos.length) % photos.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length]);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || !scroller.current) return;
    drag.current = {
      down: true,
      startX: event.clientX,
      scroll: scroller.current.scrollLeft,
      moved: false,
    };
    scroller.current.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current.down || !scroller.current) return;
    const dx = event.clientX - drag.current.startX;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    scroller.current.scrollLeft = drag.current.scroll - dx;
  }

  function onPointerUp() {
    drag.current.down = false;
  }

  function open(item: GalleryItem) {
    if (!item.src || drag.current.moved) return;
    const index = photos.findIndex((photo) => photo.src === item.src);
    if (index >= 0) setActive(index);
  }

  const current = active === null ? null : photos[active];

  return (
    <section className="gallery" id="gallery">
      <div className="wrap gallery-head">
        <div>
          <p className="eyebrow">
            <span />
            03 — The last experience
          </p>
          <h2>What the room looked like.</h2>
        </div>
          <p>
            Frames from the last room. Drag through the strip, or open one.
          </p>
      </div>

      <div
        className="film"
        ref={scroller}
        tabIndex={0}
        aria-label="Last experience gallery"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {gallery.map((item) => (
          <figure
            key={item.caption}
            className="frame"
            data-ratio={item.ratio}
          >
            <button
              type="button"
              className="frame-hit"
              onClick={() => open(item)}
              disabled={!item.src}
              aria-label={item.src ? `Open ${item.caption}` : item.caption}
            >
              <span className="holes" aria-hidden="true" />
              <span className="frame-window">
                {item.src ? (
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 700px) 72vw, 420px"
                    quality={70}
                    className="frame-photo"
                  />
                ) : (
                  <span className="frame-art" style={{ background: item.tone }}>
                    <span className="frame-watermark">Pop Up</span>
                    <span className="frame-title">{item.caption}</span>
                  </span>
                )}
              </span>
              <span className="holes" aria-hidden="true" />
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      {current?.src ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.caption}>
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActive(null)}
            aria-label="Close photograph"
          >
            Close
          </button>
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={() =>
              setActive((index) =>
                index === null ? index : (index - 1 + photos.length) % photos.length,
              )
            }
            aria-label="Previous photograph"
          >
            ←
          </button>
          <figure>
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="90vw"
              className="lightbox-photo"
            />
            <figcaption>{current.caption}</figcaption>
          </figure>
          <button
            type="button"
            className="lightbox-nav next"
            onClick={() =>
              setActive((index) =>
                index === null ? index : (index + 1) % photos.length,
              )
            }
            aria-label="Next photograph"
          >
            →
          </button>
        </div>
      ) : null}
    </section>
  );
}

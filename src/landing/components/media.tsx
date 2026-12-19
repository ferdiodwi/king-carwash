import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight, Star } from "lucide-react";
import { business, comparison, gallery, reviews } from "../content/site";
import type { SectionComponentProps } from "../lib/helpers";
import { Arrows, MapsLink, Title } from "./ui";

export function Comparison({ block }: SectionComponentProps) {
  const [split, setSplit] = useState(50);
  const pair = comparison;
  const left = pair ? "Sebelum" : "Cuci Mobil";
  const right = pair ? "Sesudah" : "Cuci Motor";
  return (
    <section id="perbandingan" className="wrap section comparison">
      <div className="section-head">
        <Title block={block} />
        {!pair && <p>Geser untuk melihat ilustrasi cuci mobil dan motor. Foto sebelum dan sesudah pencucian belum tersedia.</p>}
      </div>
      <div className={`compare${pair ? "" : " sample"}`} style={{ "--split": split + "%" } as CSSProperties}>
        <div className="after">
          <Image src={pair?.after ?? "/assets/skuter.webp"} alt={pair ? `${pair.vehicle} sesudah dicuci` : "Ilustrasi pencucian skuter"} fill sizes="92vw" />
          <span>{right}</span>
        </div>
        <div className="before">
          <Image src={pair?.before ?? "/assets/hero.webp"} alt={pair ? `${pair.vehicle} sebelum dicuci` : "Ilustrasi pembilasan mobil"} fill sizes="92vw" />
          <span>{left}</span>
        </div>
        <div aria-hidden className="handle"><ChevronsLeftRight /></div>
        <input type="range" aria-label={`Perbandingan ${left} dan ${right}`} min={0} max={100} value={split}
          aria-valuetext={`${split}% ${left}, ${100 - split}% ${right}`}
          onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
      </div>
    </section>
  );
}

export function Gallery({ block }: SectionComponentProps) {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<{ x: number; scroll: number } | null>(null);

  function move(step: number) {
    const rail = track.current;
    if (!rail) return;
    const last = rail.scrollWidth - rail.clientWidth;
    const origin = rail.children[0].getBoundingClientRect().left;
    const stops = Array.from(rail.children, item => Math.min(item.getBoundingClientRect().left - origin, last));
    const next = step > 0
      ? stops.find(stop => stop > rail.scrollLeft + 2) ?? 0
      : stops.reverse().find(stop => stop < rail.scrollLeft - 2) ?? last;
    rail.scrollTo({ left: next, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="galeri" className="gallery section">
      <div className="wrap section-head">
        <Title block={block} />
        <Arrows item="Gambar" move={move} />
      </div>
      <div className="track" ref={track} tabIndex={0} role="region" aria-label="Galeri ilustrasi pencucian"
        onPointerDown={event => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          const rail = event.currentTarget;
          start.current = { x: event.clientX, scroll: rail.scrollLeft };
          rail.setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (start.current) event.currentTarget.scrollLeft = start.current.scroll + start.current.x - event.clientX;
        }}
        onLostPointerCapture={() => { start.current = null; }}>
        {gallery.map(([photo, caption]) => (
          <figure key={photo}>
            <div className="frame" data-reveal>
              <Image src={`/assets/${photo}.webp`} alt="" fill sizes="(max-width: 700px) 85vw, 48vw" draggable={false} />
            </div>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="wrap gallery-note">Ilustrasi kegiatan pencucian mobil dan motor.</p>
    </section>
  );
}

export function Reviews({ block }: SectionComponentProps) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];
  const move = (step: number) => setIndex(i => (i + step + reviews.length) % reviews.length);
  return (
    <section id="ulasan" className="reviews dark">
      <div className="wrap section">
        <div className="score">
          <div>{business.rating} <Star fill="currentColor" aria-hidden /></div>
          <span>Rating Google Maps</span>
        </div>
        <div>
          <Title block={block} />
          {review && <figure aria-live="polite" key={review.source}>
            <blockquote>“{review.quote}”</blockquote>
            <figcaption><a href={review.source} target="_blank" rel="noopener noreferrer">{review.name}, Google Maps</a></figcaption>
          </figure>}
          {reviews.length > 1 && <Arrows item="Ulasan" move={move} />}
          <MapsLink>Lihat Ulasan Google Maps</MapsLink>
        </div>
      </div>
    </section>
  );
}

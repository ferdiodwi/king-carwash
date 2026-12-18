import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Clock3, MapPin } from "lucide-react";
import { business, photos } from "../content/site";
import { readBlockCopy, type SectionComponentProps } from "../lib/helpers";

export function useSlides() {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);
  const gestures = {
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("a, button")) return;
      start.current = event.clientX;
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (start.current === null || !event.isPrimary) return;
      const distance = event.clientX - start.current;
      if (Math.abs(distance) > 48) move(distance > 0 ? -1 : 1);
      start.current = null;
    },
    onPointerCancel() { start.current = null; },
  };
  return { index, move, gestures };
}

export function SlideControls({ index, move }: Pick<ReturnType<typeof useSlides>, "index" | "move">) {
  const number = (value: number) => String(value).padStart(2, "0");
  return (
    <div className="slide-controls" onKeyDown={event => {
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
    }}>
      <span className="sr-only" aria-live="polite">{photos[index].alt}, {index + 1} dari {photos.length}</span>
      <div className="progress" aria-hidden>
        {number(index + 1)}
        <span><i style={{ transform: `translateX(${index * 100}%)`, width: `${100 / photos.length}%` }} /></span>
        <span>{number(photos.length)}</span>
      </div>
      <button type="button" aria-label="Gambar sebelumnya" onClick={() => move(-1)}><ArrowLeft /></button>
      <button type="button" aria-label="Gambar berikutnya" onClick={() => move(1)}><ArrowRight /></button>
    </div>
  );
}

export function Hero({ block }: SectionComponentProps) {
  const { headA, headB, bodyCopy } = readBlockCopy(block);
  const { index, move, gestures } = useSlides();

  return (
    <section id="beranda" className="hero" aria-labelledby="headline" {...gestures}>
      <div className="hero-images" aria-hidden>
        {photos.map((photo, i) => (
          <Image key={photo.src} src={photo.src} alt="" fill sizes="(max-width: 640px) max(100vw, 112svh), (max-aspect-ratio: 3/4) 115svh, max(100vw, 200svh)"
            preload={i === 0} fetchPriority={i === 0 ? undefined : "low"}
            className={index === i ? "visible-slide" : ""} draggable={false} />
        ))}
      </div>
      <div className="wrap hero-body">
        <h1 id="headline" data-hero-enter>
          {headA}<br />{headB.replace(/\.$/, "")}<span>.</span>
        </h1>
        <p data-hero-enter>{bodyCopy}</p>
        <div className="actions" data-hero-enter>
          <a className="button primary" href="#layanan">Pilih Layanan <ArrowRight size={20} aria-hidden /></a>
          <a className="button secondary" href="#lokasi"><MapPin size={19} aria-hidden /> Lihat Lokasi</a>
        </div>
      </div>
      <div className="wrap hero-foot">
        <div className="details">
          <a href={business.maps} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden />{business.city}</a>
          <span><Clock3 aria-hidden />Setiap hari, {business.hours}</span>
        </div>
        <SlideControls index={index} move={move} />
      </div>
    </section>
  );
}

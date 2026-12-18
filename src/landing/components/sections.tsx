import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { business, links, photos, telephone, vehicles } from "../content/site";
import { readBlockCopy, type SectionComponentProps } from "../lib/helpers";
import { SlideControls, useSlides } from "./hero";
import { Wordmark } from "./navigation";

export function Services({ block }: SectionComponentProps) {
  const [selected, setSelected] = useState(0);
  const vehicle = vehicles[selected];
  return (
    <section className="wrap section" id="layanan" aria-labelledby="service-title">
      <h2 id="service-title">{readBlockCopy(block).headA}</h2>
      <div className="choices">
        {vehicles.map((name, i) => (
          <button key={name} type="button" aria-pressed={selected === i}
            aria-controls="harga" onClick={() => setSelected(i)}>
            <Image src={photos[i].src} fill sizes="(max-width: 640px) 90vw, 44vw" alt="" />
            <span>{name}</span>
            <i aria-hidden>{selected === i && <Check />}</i>
          </button>
        ))}
      </div>
      <div className="rate" id="harga" aria-live="polite">
        <div key={vehicle}>
          <h3>Harga Cuci {vehicle}</h3>
          <p>Hubungi kami untuk mengetahui tarif dan cakupan layanan cuci {vehicle.toLowerCase()}.</p>
        </div>
        <a className="button primary" href={telephone}><Phone size={18} aria-hidden /> Tanya Harga</a>
      </div>
    </section>
  );
}

export function Gallery({ block }: SectionComponentProps) {
  const { index, move, gestures } = useSlides();
  return (
    <section id="galeri" className="gallery" aria-labelledby="gallery-title">
      <div className="wrap section">
        <div className="gallery-header">
          <h2 id="gallery-title">{readBlockCopy(block).headA}</h2>
          <SlideControls index={index} move={move} />
        </div>
        <div className="track" {...gestures}>
          {photos.map(({ src, alt }) => (
            <div key={src} style={{ transform: `translateX(calc(-${index * 100}% - ${index * 16}px))` }}>
              <Image src={src} alt={alt} fill sizes="75vw" draggable={false} />
            </div>
          ))}
        </div>
        <p>Gambar ilustrasi sementara. Dokumentasi King Carwash akan menyusul.</p>
      </div>
    </section>
  );
}

export function Location({ block }: SectionComponentProps) {
  return (
    <>
      <section id="lokasi" className="location" aria-labelledby="location-title">
        <div className="wrap section">
          <div>
            <h2 id="location-title">{readBlockCopy(block).headA}</h2>
            <h3>King Carwash</h3>
            <address>{business.address}</address>
            <p>Setiap hari, {business.hours}</p>
            <a href={telephone}>{business.phone}</a>
            <div className="actions">
              <a className="button light" href={business.maps} target="_blank" rel="noopener noreferrer">
                Buka Google Maps <ArrowUpRight size={18} aria-hidden />
              </a>
              <a className="button secondary" href={telephone}>Hubungi Kami</a>
            </div>
          </div>
          <iframe
            title="Lokasi King Carwash di Patrang, Jember"
            src="https://maps.google.com/maps?q=-8.1500595,113.7198585&hl=id&z=17&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
      <footer>
        <div className="wrap">
          <Wordmark />
          <nav aria-label="Menu bawah">
            {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
          </nav>
          <small>© King Carwash</small>
        </div>
      </footer>
    </>
  );
}

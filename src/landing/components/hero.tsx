import Image from "next/image";
import { useContext } from "react";
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Star } from "lucide-react";
import { business, services } from "../content/site";
import { readBlockCopy, type SectionComponentProps } from "../lib/helpers";
import { VehicleContext } from "./ui";

function VisitInfo() {
  return (
    <div className="visit">
      <div className="wrap visit-inner">
        <a href={business.maps} target="_blank" rel="noopener noreferrer">
          <MapPin aria-hidden />
          <span>Lokasi<strong>{business.city} <ArrowUpRight aria-hidden /></strong></span>
        </a>
        <div>
          <Clock3 aria-hidden />
          <span>Jam operasional<strong>{business.hours}</strong></span>
        </div>
        <a href="#ulasan">
          <Star aria-hidden />
          <span>Ulasan Google<strong>{business.rating} dari 5 <ArrowUpRight aria-hidden /></strong></span>
        </a>
      </div>
    </div>
  );
}

function CategoryIcon({ motor }: { motor: boolean }) {
  return (
    <svg viewBox="0 0 32 22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {motor ? <>
        <circle cx="6" cy="15.5" r="4.6" />
        <circle cx="26" cy="15.5" r="4.6" />
        <path d="m26 15.5-6-13h-4m6 4h3M19 7h-5l-3 2-4-2-5-.5m1 1 5 2 5 6h4l4-6m-15 6h7" />
      </> : <>
        <circle cx="8" cy="16.5" r="3.2" />
        <circle cx="24" cy="16.5" r="3.2" />
        <path d="M4.5 16.5H2v-6l3-1 4-5h10l5 5 5 1.5 1 5.5h-2.5m-16 0h9M5 9.5h19m-10 0v-5" />
      </>}
    </svg>
  );
}

export function Hero({ block }: SectionComponentProps) {
  const { headA, headB, bodyCopy } = readBlockCopy(block);
  const { active, select } = useContext(VehicleContext);
  return (
    <section id="beranda" aria-labelledby="headline">
      <div className="hero">
        <div className="hero-image">
          {services.map(({ name, cover }, i) => (
            <Image src={`/assets/${cover}.webp`} key={name}
              className={i === active ? "shown" : undefined}
              alt={`Ilustrasi pembilasan ${name.toLowerCase()} di tempat cuci`}
              aria-hidden={active !== i} sizes="(max-width: 700px) 160vw, 108vw" fill
              preload={i === 0} fetchPriority={i === 0 ? undefined : "low"} />
          ))}
        </div>
        <div className="wrap hero-copy">
          <h1 id="headline">
            <span data-hero-enter>{headA} </span>
            <span data-hero-enter>{headB}</span>
          </h1>
          <p data-hero-enter>{bodyCopy}</p>
          <div className="actions" data-hero-enter>
            <a className="button primary" href="#layanan">Lihat Layanan <ArrowRight aria-hidden /></a>
            <a className="button secondary" href="#kontak"><MapPin aria-hidden /> Lokasi Kami</a>
          </div>
        </div>
        <div className="vehicles" role="group" aria-label="Pilih jenis kendaraan">
          {services.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={active === index}
              aria-controls="layanan harga" onClick={() => select(index)}>
              <CategoryIcon motor={name === "Motor"} />{name}
            </button>
          ))}
        </div>
      </div>
      <VisitInfo />
    </section>
  );
}

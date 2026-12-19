import Image from "next/image";
import { useState, useContext } from "react";
import { ArrowDownRight, ArrowUp, Clock3, MapPin, Phone } from "lucide-react";
import { business, links, processConfirmed, questions, services, stages, telephone } from "../content/site";
import { formatIDR, readBlockCopy, type SectionComponentProps } from "../lib/helpers";
import { Wordmark } from "./navigation";
import { Disclosure, MapsLink, Title, VehicleContext } from "./ui";

export function Services({ block }: SectionComponentProps) {
  const { active, expanded, select } = useContext(VehicleContext);
  return (
    <section id="layanan" className="wrap section services two-col">
      <div className="service-image frame" data-reveal>
        {services.map(({ name, photo }, i) => (
          <Image key={name} src={`/assets/${photo}.webp`} alt={`Cuci ${name}`} aria-hidden={i !== active}
            fill sizes="(max-width: 700px) 92vw, 45vw" className={i === active ? "shown" : ""} />
        ))}
      </div>
      <div className="service-list">
        <Title block={block} />
        {services.map(({ name, description }, i) => (
          <Disclosure key={name} id={`service-${i}`} expanded={expanded && active === i}
            label={<><span>0{i + 1}</span>Cuci {name}</>}
            onToggle={() => select(i, active !== i || !expanded)}>
            <p>{description}</p>
            <a className="text-link" href="#harga">Lihat harga <ArrowDownRight size={18} aria-hidden /></a>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}

export function About({ block }: SectionComponentProps) {
  const [open, setOpen] = useState(false);
  return (
    <section id="tentang" className="about dark">
      <div className="about-image" data-reveal>
        <Image src="/assets/profil.webp" fill alt="Ilustrasi petugas mencuci jendela mobil" sizes="(max-width: 700px) 160vw, 100vw" />
      </div>
      <div className="wrap section">
        <div className="about-copy">
          <span className="place"><MapPin size={18} aria-hidden /> {business.city}</span>
          <Title block={block} />
          <p>{readBlockCopy(block).bodyCopy}</p>
          <button type="button" className="text-link" aria-expanded={open} aria-controls="about-extra"
            onClick={() => setOpen(!open)}>
            {open ? "Tutup informasi" : "Kenali Kami"} <ArrowDownRight size={20} aria-hidden />
          </button>
          <div id="about-extra" className="fold" inert={!open}>
            <div>
              <address>{business.address}</address>
              <p>{business.hours}</p>
              <MapsLink>Buka Google Maps</MapsLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Pricing({ block }: SectionComponentProps) {
  const { active, select } = useContext(VehicleContext);
  const { name, price, includes } = services[active];
  return (
    <section id="harga" className="pricing">
      <div className="wrap section">
        <div className="section-head">
          <Title block={block} />
          <div className="switch" role="group" aria-label="Jenis kendaraan">
            {services.map((service, i) => (
              <button type="button" key={service.name} aria-pressed={i === active}
                onClick={() => select(i)}>{service.name}</button>
            ))}
          </div>
        </div>
        <div className="rate" aria-live="polite">
          <div key={name}>
            <h3>Cuci {name}</h3>
            <p>{includes.length ? includes.join(", ") : services[active].description}</p>
          </div>
          <strong>{price === null ? "Konfirmasi tarif via telepon" : formatIDR(price)}</strong>
          <a className="button primary" href={telephone}><Phone aria-hidden /> Tanya Harga</a>
        </div>
      </div>
    </section>
  );
}

export function Process({ block }: SectionComponentProps) {
  return (
    <section className="process" id="proses">
      <div className="wrap section">
        <div className="section-head">
          <Title block={block} />
          {!processConfirmed && <p>Ilustrasi tahapan cuci kendaraan. Urutan layanan di lokasi dapat berbeda.</p>}
        </div>
        <ol className="stages">
          {stages.map(([photo, title, text], i) => (
            <li key={title}>
              <div className="frame" data-reveal>
                <Image src={`/assets/${photo}.webp`} alt="" fill sizes="(max-width: 700px) 75vw, 23vw" />
              </div>
              <h3><span>0{i + 1}</span>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FAQ({ block }: SectionComponentProps) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="wrap section faq" id="faq">
      <div className="faq-title">
        <Title block={block} />
        <a className="text-link" href={telephone}><Phone size={16} aria-hidden /> Tanya langsung</a>
      </div>
      <div>
        {questions.map(([question, answer], i) => (
          <Disclosure key={question} id={`answer-${i}`} label={question} expanded={open === i}
            onToggle={() => setOpen(open === i ? null : i)}>
            <p>{answer} {i === 1 && <a href="#harga">Lihat harga</a>}
              {i > 1 && i < 5 && <a href={telephone}>{business.phone}</a>}
              {i === questions.length - 1 && <a href="#kontak">Lihat peta</a>}
            </p>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}

export function Location({ block }: SectionComponentProps) {
  return (
    <section id="kontak" className="location">
      <div className="wrap section two-col">
        <div>
          <Title block={block} />
          <div className="details">
            <address><MapPin aria-hidden /> {business.address}</address>
            <p><Clock3 aria-hidden /> {business.hours}</p>
            <a href={telephone}><Phone aria-hidden /> {business.phone}</a>
          </div>
          <div className="actions">
            <MapsLink className="button light">Buka Google Maps</MapsLink>
            <a className="button secondary" href={telephone}><Phone aria-hidden /> Hubungi Kami</a>
          </div>
        </div>
        <iframe title="Lokasi King Carwash di Patrang, Jember"
          src="https://maps.google.com/maps?q=-8.1500595,113.7198585&hl=id&z=17&output=embed"
          loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="dark">
      <div className="wrap">
        <div className="footer-top">
          <Wordmark />
          <nav aria-label="Menu bawah">
            {links.map(([id, name]) => <a key={id} href={`#${id}`}>{name}</a>)}
          </nav>
          <address>{business.address}<br /><MapsLink>Google Maps</MapsLink></address>
          <div>{business.hours}<br /><a href={telephone}>{business.phone}</a></div>
        </div>
        <div className="poster" aria-hidden="true">KING CARWASH</div>
        <div className="footer-base">
          <small>© King Carwash</small>
          <a href="#beranda">Kembali ke atas <ArrowUp size={16} aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}

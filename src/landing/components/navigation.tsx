import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { links, telephone } from "../content/site";

export function Wordmark() {
  return (
    <a className="wordmark" href="#beranda" aria-label="King Carwash, beranda">
      <svg viewBox="0 0 160 48" fill="currentColor" aria-hidden="true">
        <path fill="#145bff" d="M1 7 17 21 33 2 41 21 60 7 46 35H5Zm5 32h38l-3 6H7Z" />
        <g transform="translate(68 4) skewX(-12)">
          <path d="M0 0H8V10L18 0H28L15 12L24 26H14L8 16V26H0ZM29 0H37V26H29ZM41 0H49L59 14V0H67V26H59L49 12V26H41ZM94 0H77L71 6V26H94V11H82V16.5H87V20H79V6H94Z" />
          <text x="0" y="41" textLength="94" lengthAdjust="spacingAndGlyphs" fontSize="12" fontWeight="800">CARWASH</text>
        </g>
      </svg>
    </a>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("beranda");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    const update = () => {
      setScrolled(window.scrollY > 24);
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= innerHeight * 0.38);
      setActive(end ? "lokasi" : current.at(-1)?.id ?? "beranda");
    };
    const onResize = () => {
      if (innerWidth > 800) setOpen(false);
      update();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      className={`masthead${open || scrolled ? " solid" : ""}`}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onClick={event => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <div className="wrap nav-bar">
        <Wordmark />
        <a className="button primary contact" href={telephone}>
          <Phone size={17} aria-hidden /> Hubungi Kami
        </a>
        <button
          ref={trigger}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Menu utama" className={open ? "expanded" : ""}>
          {links.map(([id, name]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

import { useEffect, useRef, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { links, telephone } from "../content/site";

export function Wordmark() {
  return (
    <a className="wordmark" href="#beranda" aria-label="King Carwash, beranda">
      <svg viewBox="0 0 52 42" fill="currentColor" aria-hidden="true">
        <path d="m1 6 14 10L26 1l11 15L51 6l-5 19c-15 7-24-8-40 1Z" />
        <path d="M7 30c14-8 24 7 38-1l-1.6 6c-13 8-23-7-35 1Z" />
      </svg>
      <span>King Carwash</span>
    </a>
  );
}

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id));
    const update = () => {
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const threshold = Math.min(innerHeight * 0.38, 320);
      const current = sections.filter(el => el && el.getBoundingClientRect().top <= threshold);
      setActive(end && window.scrollY > 0 ? "kontak" : current.at(-1)?.id ?? "beranda");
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
      className="masthead"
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
        <a className="button contact" href={telephone}>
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

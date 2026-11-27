"use client";
import { useEffect, useRef, useState } from "react";

type Item = { id: string; number: string; label: string };

export default function Nav({ items, name }: { items: Item[]; name: string }) {
  const [active, setActive] = useState(items[0].id);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); toggleRef.current?.focus(); } };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header className="site-header">
        <a href="#about" className="brand" onClick={go("about")}>{name}<span className="red">.</span></a>
        <nav aria-label="Primary" className="nav-links">
          {items.map((i) => (
            <a key={i.id} href={`#${i.id}`} onClick={go(i.id)} className={active === i.id ? "active" : ""} aria-current={active === i.id ? "true" : undefined}>
              <span className="mono num">{i.number}</span> {i.label}
            </a>
          ))}
        </nav>
        <button ref={toggleRef} className="menu-btn mono" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>MENU</button>
        <div className="progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      </header>

      <nav aria-label="Section index" className="rail">
        {items.map((i) => (
          <a key={i.id} href={`#${i.id}`} onClick={go(i.id)} className={active === i.id ? "active" : ""} aria-label={i.label}>
            <span className="rail-label mono">{i.number} {i.label}</span><span className="rail-dot" />
          </a>
        ))}
      </nav>

      <div id="mobile-menu" className={`overlay ${open ? "open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" hidden={!open}>
        <button className="menu-close mono" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}>CLOSE ✕</button>
        <ul>
          {items.map((i) => (
            <li key={i.id}><a href={`#${i.id}`} onClick={go(i.id)}><span className="mono red">{i.number}</span> {i.label}</a></li>
          ))}
        </ul>
      </div>
    </>
  );
}

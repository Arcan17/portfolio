"use client";

import { useLanguage } from "@/context/LanguageContext";
import Mark from "./Mark";

export default function Navbar() {
  const { toggle, t } = useLanguage();
  const n = t.nav;
  return (
    <header className="nav">
      <div className="wrap">
        <a className="brand" href="#top"><Mark />Bastian Altamirano</a>
        <nav className="nav-links">
          <a href="#products">{n.products}</a>
          <a href="#system">{n.system}</a>
          <a href="#about">{n.about}</a>
          <a href="#contact">{n.contact}</a>
        </nav>
        <button className="lang" onClick={toggle} aria-label={n.toggleLabel}>{n.toggle}</button>
      </div>
    </header>
  );
}

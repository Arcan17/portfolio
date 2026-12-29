"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { GITHUB, LINKEDIN } from "@/lib/links";
import panel from "@/public/work/recadora-panel.webp";
import phone from "@/public/work/arcan-phone.webp";

export default function Hero() {
  const h = useLanguage().t.hero;
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <h1 className="display">{h.line}</h1>
          <p className="hero-role">{h.role}<span>{h.focus}</span></p>
          <p className="hero-sub">{h.sub}</p>
          <div className="actions">
            <a className="btn btn-main" href={LINKEDIN}>{h.contact}</a>
            <a className="btn btn-alt" href={GITHUB}>{h.github}</a>
          </div>
        </div>
        <div className="hero-shots" aria-hidden="true">
          <Image className="screen" src={panel} alt="" priority sizes="780px" />
          <Image className="phone" src={phone} alt="" priority sizes="226px" />
        </div>
      </div>
    </section>
  );
}

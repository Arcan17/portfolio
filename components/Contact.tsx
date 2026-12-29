"use client";

import { useLanguage } from "@/context/LanguageContext";
import { EMAIL, LINKEDIN } from "@/lib/links";

export default function Contact() {
  const { contact: c, footer } = useLanguage().t;
  return (
    <>
      <section className="contact" id="contact">
        <div className="wrap">
          <h2 className="display">{c.title}</h2>
          <p>{c.line}</p>
          <div className="actions">
            <a className="btn btn-main" href={LINKEDIN}>{c.linkedin}</a>
            <a className="btn btn-alt" href={`mailto:${EMAIL}`}>{c.email}</a>
          </div>
        </div>
      </section>
      <footer><div className="wrap">© 2026 Bastian Altamirano. {footer}</div></footer>
    </>
  );
}

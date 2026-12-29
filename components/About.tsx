"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { ai, skills } = useLanguage().t;
  return (
    <section id="about">
      <div className="wrap two">
        <div>
          <h2 className="display">{ai.title}</h2>
          <p>{ai.p1}</p>
          <p>{ai.p2}</p>
        </div>
        <div>
          <h2 className="display">{skills.title}</h2>
          <ul className="rows">
            {skills.items.map(([name, tools]) => (
              <li key={name}><b>{name}</b><span>{tools}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

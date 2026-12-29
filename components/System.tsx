"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ARCAN_HUB, RECADORA, repo } from "@/lib/links";

// Color con significado (ver globals.css) y dónde se puede comprobar cada etapa.
const EVIDENCE = [
  { color: "#a3afbc", name: "IntegrationOps", href: repo("integrationops") },
  { color: "var(--ai)", name: "AgentForge", href: repo("agentforge") },
  { color: "var(--ok)", name: "EvalGate", href: repo("evalgate") },
  { color: "var(--ok)", name: "ARCAN Hub", href: ARCAN_HUB },
  { color: "var(--hu)", name: "AI Company OS", href: repo("ai-company-os-showcase") },
  { color: "var(--ok)", name: "Recadora", href: RECADORA },
];

export default function System() {
  const s = useLanguage().t.system;
  return (
    <section className="system" id="system">
      <div className="wrap">
        <h2 className="display">{s.title}</h2>
        <p className="lead">{s.lead}</p>
        <ol className="flow">
          {s.steps.map((step, i) => (
            <li className="step" key={step.name} style={{ "--c": EVIDENCE[i].color } as CSSProperties}>
              <div className="node">{step.name}</div>
              <div>
                <p>{step.line}</p>
                <a href={EVIDENCE[i].href}>{EVIDENCE[i].name}</a>
              </div>
            </li>
          ))}
        </ol>
        <p className="audit"><b>{s.audit}</b>&ensp;{s.auditLine}</p>
      </div>
    </section>
  );
}

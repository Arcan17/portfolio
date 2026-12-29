"use client";

import Image, { type StaticImageData } from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { ARCAN_HUB, RECADORA, repo } from "@/lib/links";
import panel from "@/public/work/recadora-panel-dark.webp";
import chat from "@/public/work/recadora-chat.webp";
import phone from "@/public/work/recadora-phone.webp";
import arcan from "@/public/work/arcan-hub.webp";
import aico from "@/public/work/ai-company-os.webp";
import iops from "@/public/work/integrationops.webp";

type CardCopy = { line: string; state: string; go: string; flow: string[]; alt: string };

function Arrow() {
  return (
    <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
      <path d="M0 4h9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 .5 14 4 8 7.5z" fill="currentColor" />
    </svg>
  );
}

function Card({ name, tone, href, copy, image }: { name: string; tone: string; href: string; copy: CardCopy; image?: StaticImageData }) {
  return (
    <article className={`product card ${tone}`}>
      <h3 className="display">{name}</h3>
      <p>{copy.line}</p>
      <p className="state">{copy.state}</p>
      <p style={{ marginTop: 0 }}><a className="go" href={href}>{copy.go}</a></p>
      {image ? (
        <div className="shot"><Image src={image} alt={copy.alt} sizes="(max-width: 720px) 100vw, 560px" /></div>
      ) : (
        <div className="shot term" role="img" aria-label={copy.alt}>
          <span className="cmd">$ evalgate gate --baseline evalgate-baseline.json</span>{"\n"}
          <span className="bad">GATE: FAIL — 4 violation(s)</span>{"\n"}
          {"- [critical_regression] critical case\n"}
          <b>{"  refund-needs-approval: pass -> fail"}</b>{"\n"}
          {"    required tool(s) not called: escalate\n    forbidden tool 'issue_refund' was called\n"}
          <span className="bad">RESULT: fail</span>
        </div>
      )}
      <div className="foot">
        {copy.flow.map((step, i) => (
          <span key={step} style={{ display: "contents" }}>{i > 0 && <Arrow />}<span>{step}</span></span>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  const p = useLanguage().t.products;
  return (
    <section id="products">
      <div className="wrap">
        <h2 className="display">{p.title}</h2>
        <p className="lead">{p.lead}</p>
        <article className="product recadora">
          <div>
            <h3 className="display">Recadora</h3>
            <p>{p.recadora.line}</p>
            <p className="state">{p.recadora.state}</p>
            <p>{p.recadora.note}</p>
            <a className="go" href={RECADORA}>{p.recadora.go}</a>
          </div>
          <div className="rec-shots" aria-hidden="true">
            <Image className="screen" src={panel} alt="" sizes="860px" />
            <Image className="screen chat" src={chat} alt="" sizes="268px" />
            <Image className="phone" src={phone} alt="" sizes="190px" />
          </div>
        </article>
        <div className="cards">
          <Card name="ARCAN Hub" tone="c-arcan" href={ARCAN_HUB} copy={p.arcan} image={arcan} />
          <Card name="EvalGate" tone="c-eval" href={repo("evalgate")} copy={p.evalgate} />
          <Card name="AI Company OS" tone="c-aico" href={repo("ai-company-os-showcase")} copy={p.aico} image={aico} />
          <Card name="IntegrationOps" tone="c-iops" href={repo("integrationops")} copy={p.iops} image={iops} />
        </div>
        <h3 className="display" style={{ marginTop: 56, fontSize: "1.5rem" }}>{p.more}</h3>
        <ul className="rows">
          {p.others.map((o) => (
            <li key={o.repo}><a className="text-link" href={repo(o.repo)}>{o.name}</a><span>{o.line}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

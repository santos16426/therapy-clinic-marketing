import Link from "next/link";
import Nav from "./Nav";
import JsonLd from "./JsonLd";
import NapBlock from "./NapBlock";
import LandingCTA from "./LandingCTA";
import ServiceLinks from "./ServiceLinks";
import { getLanding } from "@/lib/landings";
import { serviceJsonLd } from "@/lib/seo";
import { legalName } from "@/lib/nap";

function Section({ section }) {
  const List = section.ordered ? "ol" : "ul";
  return (
    <section className="landing-section">
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
      {section.items && (
        <List className={section.ordered ? "steps" : "bullets"}>
          {section.items.map((item) => <li key={item}>{item}</li>)}
        </List>
      )}
      {section.chips && (
        <div className="chips">{section.chips.map((c) => <span key={c}>{c}</span>)}</div>
      )}
    </section>
  );
}

/** Shared server template: unique copy comes from `lib/landings.js`; NAP/CTA are shared. */
export default function SeoLanding({ path }) {
  const landing = getLanding(path);
  const related = landing.related.map((p) => getLanding(p));
  return (
    <>
      <JsonLd data={serviceJsonLd(landing)} />
      <Nav home={false} />
      <main className="landing">
        <header className="landing-hero">
          <span className="hand note">{landing.eyebrow}</span>
          <h1>{landing.h1}</h1>
          <p className="lede">{landing.lede}</p>
          <LandingCTA />
        </header>
        {landing.sections.map((s) => <Section key={s.heading} section={s} />)}
        <section className="landing-section related">
          <h2>Related</h2>
          <ul className="bullets">
            {related.map((r) => (
              <li key={r.path}><Link href={r.path}>{r.h1}</Link></li>
            ))}
            <li><Link href="/">{legalName} home — all programs</Link></li>
            <li><Link href="/#contact">Contact and visit details</Link></li>
          </ul>
        </section>
        <section className="landing-section landing-nap">
          <NapBlock />
          <LandingCTA />
        </section>
      </main>
      <footer className="landing-footer">
        <ServiceLinks exclude={path} />
        <p>© 2026 {legalName}</p>
      </footer>
    </>
  );
}

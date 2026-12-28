import type { Metadata } from "next";
import Link from "next/link";
import Buddy from "@/components/Buddy";
import FocusWords from "@/components/FocusWords";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "Why we're building Cracked Spine, an iPhone reading app with on-device narration, self-keeping stats and a hand-drawn buddy, and the principles behind it.",
  alternates: { canonical: "/about" },
};

const principles = [
  ["The book is the hero.", "While you read, nothing moves except the read-along highlight."],
  ["Your books stay yours.", "Files, highlights and stats live on your iPhone. Narration is generated there too."],
  ["One clear action per screen.", "Always in the same place. Everything else is quieter."],
  ["Celebrate rare things.", "Finishing a book gets a moment. Opening a page doesn't."],
  ["Character in the margins.", "The buddy and the doodles add warmth, never meaning. Switch them off and nothing is lost."],
  ["Yours to change.", "Fonts, colours and layout are your choice, and every combination stays readable."],
];

export default function About() {
  return (
    <div className="wrap" style={{ paddingTop: "clamp(48px, 8vw, 96px)" }}>
      <div style={{ display: "flex", alignItems: "end", gap: 24, flexWrap: "wrap" }}>
        <h1 className="display" style={{ fontSize: "clamp(48px, 8vw, 88px)", margin: 0, flex: "1 1 400px" }}><FocusWords text="Made for people who crack the spine." mark="crack" /></h1>
        <div className="fade-in" style={{ animationDelay: "0.8s" }}><Buddy species="owl" mood="reading" bob size={130} /></div>
      </div>
      <section className="section" style={{ borderTop: 0 }}>
        <Reveal className="story">
          <p>Reading apps tend to do one thing. Some open your books, some read them to you, and some count your streaks. You end up juggling three apps and a spreadsheet.</p>
          <p>Cracked Spine puts it in one place. Because you read inside the app, your minutes, streaks and finished books keep themselves. Because the voices run on your phone, narration is private, works on a plane, and doesn't cost us a server bill for every hour you listen. That's why the free plan can be generous.</p>
          <p>It's built by {site.developer}, a small independent studio. We don't run ads, we don't sell data, and we don't track you across other apps.</p>
        </Reveal>
      </section>
      <section className="section">
        <Reveal>
          <p className="eyebrow">How we build it</p>
          <h2 className="display h2">Six principles</h2>
          <div className="plans" style={{ marginTop: 32 }}>
            {principles.map(([t, d]) => (
              <div className="plan" key={t}><h3 style={{ fontSize: 20 }}>{t}</h3><p style={{ margin: "8px 0 0" }}>{d}</p></div>
            ))}
          </div>
        </Reveal>
      </section>
      <section className="section">
        <Reveal>
          <p className="eyebrow">Thanks</p>
          <p className="lede">Cracked Spine voices use Kokoro-82M by hexgrad (Apache 2.0) and its Swift port. The reader uses the Readium toolkit. Fonts are Fraunces, Literata, Newsreader, Atkinson Hyperlegible and OpenDyslexic, all under the SIL Open Font License.</p>
        </Reveal>
      </section>
      <section className="section">
        <div className="ready">
          <h2 className="display"><Buddy species="cat" mood="idle" bob />Say hello.</h2>
          <a className="btn btn-primary" href={`mailto:${site.email}`}>Email us</a>
        </div>
        <p className="muted" style={{ marginTop: 16, fontSize: 15 }}>Or read the <Link href="/privacy">privacy policy</Link>.</p>
      </section>
    </div>
  );
}

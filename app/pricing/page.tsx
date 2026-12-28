import type { Metadata } from "next";
import PricingPlans from "@/components/PricingPlans";
import FocusWords from "@/components/FocusWords";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: `Cracked Spine is free, with ${site.price.freeHours} hours a month of lifelike on-device narration and unlimited Apple voices. Plus is ${site.price.monthly} a month or ${site.price.yearly} a year for unlimited narration.`,
  alternates: { canonical: "/pricing" },
};

const faqs = [
  { q: "What counts towards the 25 free hours?", a: "Only time spent reading aloud with a Cracked Spine voice. Previews in the voice picker don't count, and neither do Apple voices or Personal Voice, which are always unlimited." },
  { q: "What happens when I run out?", a: "Read-aloud carries on with an Apple voice of your choice. Your Cracked Spine hours come back on the 1st of the month, or you can switch to Plus for unlimited." },
  { q: "Are premium voices or making my own voice part of Plus?", a: "Not yet. They're what we're working on next, and we'll say clearly what they cost before they're available. Today, Plus is unlimited Cracked Spine voices." },
  { q: "Do my friends need Plus?", a: "No. Friends and the leaderboard are free for everyone, on every plan." },
  { q: "What can my friends see?", a: "Your name, username, and your totals: minutes read, books finished and your streak. Never the titles you're reading, your highlights or your notes." },
  { q: "Can I use books from Kindle or Audible?", a: "Cracked Spine opens DRM-free EPUB, PDF and text files. Books locked to another store's app can't be opened, but you can bring your reading history over from Kobo and Libby, and read your saved Instapaper articles." },
  { q: "How do I cancel?", a: "In the iPhone Settings app: tap your name, then Subscriptions, then Cracked Spine Plus. Cancel at least 24 hours before it renews and you keep Plus until the end of the period." },
];

export default function Pricing() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <div className="wrap" style={{ paddingTop: "clamp(48px, 8vw, 96px)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <h1 className="display" style={{ fontSize: "clamp(48px, 8vw, 88px)", margin: 0 }}><FocusWords text="Free to read." /></h1>
      <p className="lede fade-in" style={{ animationDelay: "0.5s", marginTop: 18 }}>
        Every reading feature is free. Plus is for people who listen to whole books with Cracked Spine voices.
      </p>
      <div style={{ marginTop: 40 }}><PricingPlans /></div>
      <section className="section" id="faq" style={{ marginTop: 80 }}>
        <h2 className="display h2">Questions</h2>
        <div className="faq">
          {faqs.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
        </div>
      </section>
    </div>
  );
}

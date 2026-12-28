import Link from "next/link";
import Buddy from "@/components/Buddy";
import FocusWords from "@/components/FocusWords";
import Reveal from "@/components/Reveal";
import AppStoreBadge from "@/components/AppStoreBadge";
import HowItWorks from "@/components/HowItWorks";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: site.name,
  operatingSystem: "iOS 18 or later",
  applicationCategory: "BookApplication",
  description: site.description,
  url: site.url,
  author: { "@type": "Organization", name: site.developer, email: site.email },
  offers: [
    { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD" },
    { "@type": "Offer", name: "Plus (monthly)", price: "4.99", priceCurrency: "USD" },
    { "@type": "Offer", name: "Plus (yearly)", price: "39.99", priceCurrency: "USD" },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="hero">
        <div className="hero-sky" aria-hidden />
        <div style={{ position: "relative" }}>
          <div className="definition">
            <div className="fade-in" style={{ animationDelay: "1.1s" }}><Buddy species="fox" mood="reading" className="def-buddy" bob size={84} /></div>
            <p className="def-head">
              <dfn className="display"><FocusWords text="crack·ed spine" step={0.08} /></dfn>
              <span className="def-say"><FocusWords text="/krakt spīn/" start={0.16} step={0.08} /></span>
              <i className="def-pos"><FocusWords text="noun" start={0.3} /></i>
            </p>
            <p className="def-body"><FocusWords text="the crease a book gets from being loved." start={0.3} step={0.05} /></p>
            <p className="def-tie"><FocusWords text="Every book you love should have one. Cracked Spine keeps you reading." start={0.6} step={0.035} /></p>
          </div>
          <h1 className="display"><FocusWords text="Read the books you own, out loud." start={0.95} step={0.1} mark="loud" /></h1>
          <p className="sub muted fade-in" style={{ animationDelay: "1.5s" }}>
            An iPhone reader for your EPUBs, PDFs and text files. It reads them aloud, counts every minute, and lets you race your friends.
          </p>
          <div className="cta fade-in" style={{ animationDelay: "1.7s" }} id="get">
            <AppStoreBadge />
            <Link href="/pricing" className="btn btn-outline">See pricing</Link>
          </div>
        </div>
      </section>

      <div className="wrap" id="features">
        <section className="section">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2 className="display h2">Open a book. The rest keeps itself.</h2>
            <p className="lede">Four things the app does for you, in the order you'll meet them.</p>
          </Reveal>
          <Reveal className="how-wrap">
            <HowItWorks />
          </Reveal>
        </section>

        <section className="section friends" id="friends">
          <Reveal>
            <p className="eyebrow">Read with friends</p>
            <h2 className="display h2">Reading is better with a little competition.</h2>
            <p className="lede">Add your friends and race them through the week. Every minute you read counts, and your buddy keeps score with plenty of opinions.</p>
          </Reveal>
          <Reveal className="friends-grid">
            <div className="page-card friends-board" aria-hidden>
              <Buddy species="fox" mood="cheering" className="buddy-perch" />
              <span className="bubble" style={{ top: -46, right: 104 }}>You're catching Maya!</span>
              <div className="seg"><span className="on">This week</span><span>All time</span><span>Streak</span><span>Books</span></div>
              <div className="leader">
                <div><span className="rank">1</span><span className="face">☺</span>Maya<span className="mins">6h 40m</span></div>
                <div className="me"><span className="rank">2</span><span className="face">◡</span>You<span className="mins">6h 12m</span></div>
                <div><span className="rank">3</span><span className="face">˘</span>Theo<span className="mins">3h 05m</span></div>
                <div><span className="rank">4</span><span className="face">ᵔ</span>Priya<span className="mins">2h 48m</span></div>
              </div>
            </div>
            <div className="friends-side">
              <div className="invite" aria-hidden>
                <p className="eyebrow" style={{ margin: 0 }}>Your friend code</p>
                <b>7F3A9C2E</b>
                <span className="btn btn-primary btn-small">Share code</span>
              </div>
              <div className="friend-points">
                <div><h3>Add with a code</h3><p>Share your code by message. Nobody can find you unless you give it to them.</p></div>
                <div><h3>Four ways to win</h3><p>This week, all time, longest streak or most books finished.</p></div>
                <div><h3>Only totals are shared</h3><p>Friends see minutes, books and streaks. Never titles, highlights or notes.</p></div>
                <div><h3>A buddy with opinions</h3><p>It cheers when you take the lead and sulks when you slip to second.</p></div>
              </div>
            </div>
          </Reveal>
          <Reveal className="lonely">
            <Buddy species="cat" mood="sulking" size={84} />
            <p><b>No friends yet?</b> <span className="muted">Your buddy will ask if it's not enough. Friends are free on every plan.</span></p>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <p className="eyebrow">Meet your buddy</p>
            <h2 className="display h2">Someone to read with, even alone.</h2>
            <p className="lede">Pick a fox, a cat or an owl. They perch on your cards, nap when you've been away, cheer when you finish a book, and sulk a little when you don't have friends yet.</p>
            <div className="buddies">
              <div className="buddy-card"><Buddy species="fox" mood="idle" bob alt="Fox buddy" /><h3>Fox</h3><p>Keen, a little dramatic</p></div>
              <div className="buddy-card"><Buddy species="cat" mood="sleeping" bob alt="Cat buddy, napping" /><h3>Cat</h3><p>Reads with one eye open</p></div>
              <div className="buddy-card"><Buddy species="owl" mood="reading" bob alt="Owl buddy, reading" /><h3>Owl</h3><p>Up late, every night</p></div>
            </div>
          </Reveal>
        </section>

        <section className="section">
          <Reveal className="story">
            <p className="eyebrow">The story</p>
            <h2 className="display h2">Why it's called Cracked Spine.</h2>
            <p>A cracked spine is how you can tell a book was loved. It was carried in bags, read in bed and opened flat on the kitchen table.</p>
            <p>We wanted an app that felt like that. One that opens the files you already own, reads them to you in a voice worth listening to, and quietly notices that you kept going.</p>
            <p>So the stats keep themselves, the voices run on your phone instead of a server, and a small hand-drawn buddy sits in the margins to keep you company.</p>
            <p className="sig"><Link href="/about">More about us →</Link></p>
          </Reveal>
        </section>

        <section className="section">
          <Reveal>
            <p className="eyebrow">Pricing</p>
            <h2 className="display h2">Free to read. Plus if you listen a lot.</h2>
            <p className="lede">The free plan includes {site.price.freeHours} hours a month of Cracked Spine voices, plus unlimited Apple voices and Personal Voice. Plus is {site.price.monthly} a month for unlimited narration.</p>
            <p style={{ marginTop: 24 }}><Link href="/pricing" className="btn btn-outline">Compare plans</Link></p>
          </Reveal>
        </section>

        <section className="section">
          <div className="ready">
            <h2 className="display"><Buddy species="fox" mood="cheering" bob />Ready when you are.</h2>
            <AppStoreBadge />
          </div>
        </section>
      </div>
    </>
  );
}

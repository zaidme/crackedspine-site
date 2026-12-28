import Link from "next/link";
import Buddy from "@/components/Buddy";
import FocusWords from "@/components/FocusWords";
import Reveal from "@/components/Reveal";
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
          <div className="fade-in" style={{ animationDelay: "0.9s" }}><Buddy species="fox" mood="reading" className="hero-buddy" bob size={160} /></div>
          <h1 className="display"><FocusWords text="Read the books you own, out loud." mark="loud" /></h1>
          <p className="sub muted fade-in" style={{ animationDelay: "1.1s" }}>
            An iPhone reader for your EPUBs, PDFs and text files, with lifelike narration, streaks, friends, and a small buddy in the margins.
          </p>
          <div className="cta fade-in" style={{ animationDelay: "1.3s" }} id="get">
            <span className="btn btn-primary" aria-disabled>Coming soon to the App Store</span>
            <Link href="/pricing" className="btn btn-outline">See pricing</Link>
          </div>
        </div>
      </section>

      <div className="wrap" id="features">
        <section className="section">
          <Reveal>
            <p className="eyebrow">What it does</p>
            <h2 className="display h2">Everything a reader wants, nothing in the way.</h2>
            <p className="lede">The book is the hero. The rest of the app quietly keeps count, reads along, and gets out of your way.</p>
          </Reveal>

          <div style={{ marginTop: 80 }}>
            <Reveal className="feature">
              <div>
                <h3 className="display">A reader for files you own</h3>
                <p>Open EPUB, PDF and plain text, DRM-free. Add books from Files, save articles from Instapaper, and bring your reading history over from Kobo and Libby.</p>
                <ul>
                  <li>Literata, Newsreader, Atkinson Hyperlegible or OpenDyslexic</li>
                  <li>Highlights, bookmarks and collections</li>
                  <li>Night warmth and page colours that stay readable</li>
                </ul>
              </div>
              <div className="page-card" aria-hidden>
                <Buddy species="cat" mood="reading" className="buddy-perch" />
                <p className="eyebrow" style={{ margin: 0 }}>Chapter 3</p>
                <p className="book">The house was quiet in the way only <span className="marker">old houses</span> are, as if it were listening for footsteps that had stopped coming years ago.</p>
              </div>
            </Reveal>

            <Reveal className="feature flip">
              <div>
                <h3 className="display">Narration that sounds like a storyteller</h3>
                <p>Cracked Spine voices are generated right on your iPhone, so they work offline and nothing you read leaves your phone. Every word lights up as it's spoken.</p>
                <ul>
                  <li>American and British storytellers</li>
                  <li>{site.price.freeHours} free hours every month, unlimited with Plus</li>
                  <li>Or use Apple voices and your own Personal Voice, free and unlimited</li>
                </ul>
              </div>
              <div className="page-card" aria-hidden>
                <p className="book"><span className="sentence">It was the kind of evening that asked for <span className="now">one</span> more chapter.</span> The lamp hummed, the tea went cold, and nobody minded.</p>
                <div className="playbar">
                  <span className="play"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg></span>
                  <div><b>Fable</b> · British storyteller<br /><span className="muted">Chapter 7 · 18 min left</span></div>
                </div>
              </div>
            </Reveal>

            <Reveal className="feature">
              <div>
                <h3 className="display">Stats that keep themselves</h3>
                <p>Every minute in the reader counts on its own. Watch your streak grow, swipe from the chart to a calendar, and see the month fill in.</p>
                <ul>
                  <li>Streaks, minutes and books finished</li>
                  <li>A 14-day chart and a month calendar</li>
                  <li>Optional timelapse of your reading session</li>
                </ul>
              </div>
              <div className="page-card" aria-hidden>
                <div className="stat-row">
                  <div className="tile" style={{ position: "relative" }}>
                    <Buddy species="owl" mood="cheering" size={54} className="" />
                    <b>12</b><span>day streak</span>
                  </div>
                  <div className="tile"><b>9h</b><span>this month</span></div>
                  <div className="tile"><b>4</b><span>finished</span></div>
                </div>
                <div className="bars">{[30, 55, 20, 70, 45, 80, 60, 35, 90, 50, 65, 75, 40, 85].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
              </div>
            </Reveal>

            <Reveal className="feature flip">
              <div>
                <h3 className="display">Read with friends</h3>
                <p>Add friends with a code and see who read the most this week. Only totals are shared: minutes, books finished and streaks, never what you're reading.</p>
                <ul>
                  <li>A weekly leaderboard</li>
                  <li>Totals from every app you read in</li>
                  <li>Your buddy has opinions about your rank</li>
                </ul>
              </div>
              <div className="page-card" aria-hidden style={{ marginTop: 40 }}>
                <Buddy species="fox" mood="sulking" className="buddy-perch" />
                <span className="bubble" style={{ top: -44, right: 100 }}>Second place. Again.</span>
                <div className="leader">
                  <div><span className="rank">1</span><span className="face">☺</span>Maya<span className="mins">6h 40m</span></div>
                  <div><span className="rank">2</span><span className="face">◡</span>You<span className="mins">5h 12m</span></div>
                  <div><span className="rank">3</span><span className="face">˘</span>Theo<span className="mins">3h 05m</span></div>
                </div>
              </div>
            </Reveal>
          </div>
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
            <span className="btn btn-primary" aria-disabled>Coming soon to the App Store</span>
          </div>
        </section>
      </div>
    </>
  );
}

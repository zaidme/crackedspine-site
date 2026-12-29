import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

// Keep in step with supabase/migrations in the app repo.
export const metadata: Metadata = {
  title: "Privacy policy",
  description: "What Cracked Spine collects (very little), where it's kept, and how to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <article className="legal">
      <h1 className="display">Privacy policy</h1>
      <p className="muted">Last updated {site.updated}</p>
      <div className="summary">
        <p><b>The short version:</b> your books, highlights, notes and reading stats stay on your iPhone. Narration is generated on your iPhone. There are no ads, no analytics and no tracking. If you choose to use Friends, we keep your email, your name, a username and your reading totals so friends can see them, and you can delete all of it in the app.</p>
      </div>

      <p>This policy covers the Cracked Spine app for iPhone and this website. It's provided by {site.developer} ("we"). Questions go to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>

      <h2>What stays on your iPhone</h2>
      <ul>
        <li>Your books and documents, and where you are in each one</li>
        <li>Highlights, bookmarks, collections and settings</li>
        <li>Reading sessions, minutes, streaks and finished books</li>
        <li>Reading timelapses recorded with the camera. They are saved on your phone and only leave it if you share one yourself.</li>
        <li>Speech from Cracked Spine voices, which is generated on the device. The text being read is never sent to us or anyone else.</li>
      </ul>
      <p>We can't see any of this. It's included in your iPhone's own backups (iCloud or computer), which Apple's privacy policy covers.</p>

      <h2>Friends (optional)</h2>
      <p>Friends is off until you sign in. If you sign in, we store:</p>
      <ul>
        <li><b>Email address</b>, used to send you a sign-in link</li>
        <li><b>Display name and username</b>, shown to your friends</li>
        <li><b>An account ID</b>, created automatically</li>
        <li><b>Reading totals</b>: minutes read, books finished and your streak, shown on your friends' leaderboard, and when you last read (a time our server records when your total goes up)</li>
        <li><b>Live now</b>: while you're reading, the time you started and a "still reading" time that updates about once a minute, so friends can see you're reading right now. It's deleted when you stop. Turn it off with "Show friends when I'm reading" in the Friends menu.</li>
        <li><b>Nudges</b>: who nudged whom, when, and when it was seen. Only the two of you can see a nudge.</li>
        <li><b>Milestones and kudos</b>: when your totals show you finished a book or reached a 7, 30 or 100-day streak, our server notes the milestone, and friends can see it for 14 days and give kudos. Friends see how many kudos a milestone has; only you see who gave them.</li>
      </ul>
      <p>We never upload what you're reading: no titles, no text, no highlights. Only people you've added as friends can see your profile and totals. This data is hosted by our database provider, Supabase, which processes it on our behalf.</p>
      <p><b>Deleting it:</b> in the app, open Friends, open the menu and tap Delete account. Your profile, friendships, totals, live status, nudges, milestones and kudos are deleted from our servers straight away. You can also email us and we'll delete it for you.</p>

      <h2>When the app talks to other services</h2>
      <p>Only when you use the feature that needs it:</p>
      <ul>
        <li><b>Downloading Cracked Spine voices</b>: the voice files download once from GitHub, which sees your IP address like any download.</li>
        <li><b>Instapaper</b>: if you connect your account, the app fetches your saved articles directly from Instapaper. Your Instapaper sign-in is stored in the iPhone Keychain.</li>
        <li><b>Send to Kobo or Kindle with BookDrop</b>: the book you choose is uploaded to bookdrop.cc, a free third-party service, so your e-reader can download it. Use it only for files you have the right to copy.</li>
        <li><b>Kobo sync</b>: reads the Kobo's own database file from the device you connect. Nothing is uploaded.</li>
        <li><b>Purchases</b>: Plus is sold by Apple. We never see your payment details; Apple tells the app only whether you have Plus.</li>
      </ul>

      <h2>What we don't do</h2>
      <ul>
        <li>No advertising, and no advertising or analytics code in the app</li>
        <li>No tracking across other companies' apps or websites</li>
        <li>No selling or renting of personal data</li>
      </ul>

      <h2>This website</h2>
      <p>The site doesn't use cookies, analytics or trackers. It remembers your light or dark choice in your own browser. Our host, Vercel, keeps standard server logs (such as IP addresses) for security and reliability.</p>

      <h2>Children</h2>
      <p>Cracked Spine isn't directed at children under 13, and we don't knowingly collect personal data from them. If you think a child has created a Friends account, email us and we'll delete it.</p>

      <h2>Your rights</h2>
      <p>Wherever you live, you can ask to see, correct, export or delete the personal data we hold about you (in practice, your Friends account). Email <a href={`mailto:${site.email}`}>{site.email}</a> and we'll reply within 30 days. If you're in the EU, UK or another region with data protection laws, you can also complain to your local regulator. We keep Friends data until you delete your account.</p>

      <h2>Changes</h2>
      <p>If this policy changes, we'll update the date above. We'll tell you in the app before any change that affects data you've already given us.</p>

      <p className="muted" style={{ marginTop: 40 }}>See also the <Link href="/terms">terms of use</Link>.</p>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using Cracked Spine and Cracked Spine Plus.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <article className="legal">
      <h1 className="display">Terms of use</h1>
      <p className="muted">Last updated {site.updated}</p>
      <div className="summary">
        <p><b>The short version:</b> use Cracked Spine for books you have the right to read, be kind on the leaderboard, and know that Plus renews until you cancel it in your Apple Account.</p>
      </div>

      <p>These terms are between you and {site.developer} ("we") and cover the Cracked Spine app and this website. Apple's standard <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Licensed Application End User License Agreement</a> also applies to the app. Where the two differ, these terms add to it.</p>

      <h2>Your books</h2>
      <p>Cracked Spine opens files you provide. You're responsible for having the right to read, convert and send them. We don't provide, sell or host books.</p>

      <h2>Cracked Spine Plus</h2>
      <ul>
        <li>Plus costs {site.price.monthly} a month or {site.price.yearly} a year in the US (local prices are shown in the App Store) and gives unlimited use of Cracked Spine voices.</li>
        <li>Payment is charged to your Apple Account when you confirm the purchase.</li>
        <li>It renews automatically at the same price unless you cancel at least 24 hours before the end of the current period. Your account is charged for the renewal within 24 hours before the period ends.</li>
        <li>Manage or cancel in the iPhone Settings app: tap your name, then Subscriptions. If you cancel, Plus stays active until the end of the period you've paid for.</li>
        <li>Refunds are handled by Apple at <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.</li>
        <li>The free plan includes {site.price.freeHours} hours of Cracked Spine voices each calendar month. If we ever change what Free or Plus include, we'll say so in the app before it takes effect, and the change will apply only from your next billing period.</li>
      </ul>

      <h2>Friends</h2>
      <p>Choose a name and username that aren't offensive, impersonating, or someone else's. You can remove any friend at any time, and report a profile to us from its menu. We may remove accounts that break these rules.</p>

      <h2>Third-party services</h2>
      <p>Some features use services we don't run, such as Instapaper and BookDrop. Their own terms apply when you use them, and we're not responsible for them.</p>

      <h2>No warranty</h2>
      <p>We work hard on Cracked Spine, but it's provided "as is". Read-aloud can mispronounce words, and stats are only as accurate as the time you spend in the app. To the extent the law allows, we're not liable for indirect or incidental losses, and our total liability is limited to what you paid us in the last 12 months.</p>

      <h2>Changes and contact</h2>
      <p>We may update these terms and will change the date above when we do. Questions: <a href={`mailto:${site.email}`}>{site.email}</a>. See also the <Link href="/privacy">privacy policy</Link>.</p>
    </article>
  );
}

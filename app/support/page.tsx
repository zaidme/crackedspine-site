import type { Metadata } from "next";
import Link from "next/link";
import Buddy from "@/components/Buddy";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Cracked Spine: email support, restore purchases, cancel Plus, delete your Friends account.",
  alternates: { canonical: "/support" },
};

export default function Support() {
  return (
    <article className="legal">
      <Buddy species="cat" mood="idle" size={110} bob />
      <h1 className="display">Support</h1>
      <p>Something not working, or an idea? Email <a href={`mailto:${site.email}`}>{site.email}</a>. A person reads every message, usually within two working days.</p>
      <p><a className="btn btn-primary" href={`mailto:${site.email}?subject=Cracked%20Spine%20support`}>Email support</a></p>

      <h2>Restore Plus on a new iPhone</h2>
      <p>Open Settings in the app, tap Cracked Spine Plus, then Restore purchases. Use the same Apple Account you bought it with.</p>

      <h2>Cancel Plus</h2>
      <p>In the iPhone Settings app, tap your name, then Subscriptions, then Cracked Spine Plus.</p>

      <h2>Cracked Spine voices won't download</h2>
      <p>They need about 350 MB of free space, Wi-Fi is recommended, and they run on iPhone 12 or newer. Keep the app open until the download finishes.</p>

      <h2>Delete your Friends account</h2>
      <p>Open Friends, open the menu and tap Delete account. It's deleted straight away. See the <Link href="/privacy">privacy policy</Link> for what's stored.</p>

      <h2>Report a profile</h2>
      <p>Press and hold a friend on the leaderboard and choose Report profile, or email us their username.</p>
    </article>
  );
}

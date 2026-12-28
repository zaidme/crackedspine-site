import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link href="/" className="brand"><img src="/buddies/fox-idle.svg" alt="" width={28} height={28} />Cracked Spine</Link>
          <p className="muted" style={{ fontSize: 14, maxWidth: "32ch" }}>A reading app for the books you own, with a buddy in the margins.</p>
        </div>
        <div>
          <h3>App</h3>
          <ul>
            <li><Link href="/#features">Features</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <h3>Help</h3>
          <ul>
            <li><Link href="/support">Support</Link></li>
            <li><a href={`mailto:${site.email}`}>Email us</a></li>
            <li><Link href="/pricing#faq">Questions</Link></li>
          </ul>
        </div>
        <div>
          <h3>Legal</h3>
          <ul>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/terms">Terms of use</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2026 {site.developer}</span>
        <span>Made for people who crack the spine</span>
      </div>
    </footer>
  );
}

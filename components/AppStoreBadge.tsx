import { site } from "@/lib/site";

/**
 * "Download on the App Store" badge, drawn in HTML/CSS with a generic phone glyph.
 * TODO before launch: swap in Apple's official badge artwork from Apple's marketing
 * resources (https://developer.apple.com/app-store/marketing/guidelines/) and set
 * site.appStoreUrl. Until the URL is set, the badge is not a link and says "Coming soon".
 */
export default function AppStoreBadge({ size = "normal", note = true }: { size?: "normal" | "small"; note?: boolean }) {
  const live = site.appStoreUrl !== "";
  const inner = (
    <>
      <svg className="badge-glyph" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="2.5" width="12" height="19" rx="2.6" />
        <path d="M12 8v6.5M9.2 11.8 12 14.6l2.8-2.8" />
      </svg>
      <span className="badge-text">
        <small>Download on the</small>
        <b>App Store</b>
      </span>
    </>
  );
  const cls = `store-badge${size === "small" ? " store-badge-small" : ""}`;
  return (
    <span className={`store-badge-wrap${size === "small" ? " is-small" : ""}`}>
      {live ? (
        <a href={site.appStoreUrl} className={cls} aria-label="Download Cracked Spine on the App Store">{inner}</a>
      ) : (
        <span className={cls} role="link" aria-disabled="true" aria-label="Download on the App Store, coming soon">{inner}</span>
      )}
      {!live && note && <span className="store-soon">Coming soon</span>}
    </span>
  );
}

export type Species = "fox" | "cat" | "owl";
export type Mood = "idle" | "reading" | "sleeping" | "cheering" | "sulking";

/** The app's reading buddies, drawn from the same shapes (scripts/buddies.py). */
export default function Buddy({ species = "fox", mood = "idle", className = "", alt = "", bob = false, size }:
  { species?: Species; mood?: Mood; className?: string; alt?: string; bob?: boolean; size?: number }) {
  return <img src={`/buddies/${species}-${mood}.svg`} alt={alt} width={size ?? 100} height={size ?? 100}
    className={`${className}${bob ? " bob" : ""}`} loading="lazy" />;
}

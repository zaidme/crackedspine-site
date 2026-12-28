"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="Cracked Spine home">
          <img src="/buddies/fox-idle.svg" alt="" width={30} height={30} />
          Cracked Spine
        </Link>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={l.href === "/" ? "hide-sm" : undefined}
              aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <Link href="/#get" className="btn btn-primary btn-small hide-sm">Get the app</Link>
        </nav>
      </div>
    </header>
  );
}

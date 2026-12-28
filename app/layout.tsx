import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { DM_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const display = localFont({ src: "./fonts/Fraunces.ttf", variable: "--font-display", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: read your books, aloud and with friends`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["EPUB reader", "PDF reader", "read aloud", "text to speech", "audiobook", "reading tracker", "reading streak", "book stats", "iPhone reading app", "Kobo", "Personal Voice"],
  authors: [{ name: site.developer }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, url: site.url, title: `${site.name}: ${site.tagline}`, description: site.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#000000" }],
};

// Set the theme before paint: saved choice, else the system's. ?still also turns off the intro animations (screenshots).
const themeScript = `try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;if(/[?&]still/.test(location.search))document.documentElement.classList.add('still')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript><style>{`.reveal{opacity:1;transform:none}.how-tabs{display:none}.how-panel[hidden]{display:grid}.how-panel+.how-panel{margin-top:72px}`}</style></noscript>
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

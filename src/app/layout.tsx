import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import { education } from "@/data/record";
import { siteUrl } from "@/lib/site";
import { bootScript } from "@/lib/theme-script";
import { Providers } from "@/components/providers/Providers";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { Cursor } from "@/components/chrome/Cursor";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
});

const description = `${profile.name} — ${profile.title} at ${profile.company} building multi-tenant SaaS backends, real-time voice & LLM platforms, and cost-efficient AWS infrastructure.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name} — ${profile.title}`, template: `%s — ${profile.name}` },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    "Shekhar Yadav",
    "Software Developer",
    "Node.js",
    "TypeScript",
    "AWS",
    "Multi-tenant SaaS",
    "Delhi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: `${profile.name} — ${profile.title}`,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${profile.name} — ${profile.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0a" },
    { media: "(prefers-color-scheme: light)", color: "#f2eee7" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  image: `${siteUrl}${profile.photo.src}`,
  worksFor: { "@type": "Organization", name: profile.company },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
  address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
  sameAs: profile.socials.map((s) => s.href),
  knowsAbout: skills.flatMap((g) => g.items).slice(0, 24),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Providers>
          <ScrollProgress />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
          <CommandPalette />
          <Cursor />
        </Providers>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}

/** CSS-only preloader (see globals.css) — first visit only, never blocks JS. */
function Preloader() {
  return (
    <div className="preloader place-items-center" aria-hidden="true">
      <div className="w-[min(22rem,70vw)]">
        <div className="flex items-end justify-between">
          <span className="label">{profile.name}</span>
          <span className="tabular text-step-3 leading-none font-medium tracking-[-0.04em]">
            <span className="preloader-count" />
            <span className="text-accent">%</span>
          </span>
        </div>
        <div className="mt-4 h-px bg-line">
          <div className="preloader-bar h-px bg-accent" />
        </div>
        <p className="label mt-3">Acquiring signal</p>
      </div>
    </div>
  );
}

import type { Metadata, Viewport } from "next";
import { Manrope, Inter, Nunito } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/data";
import { PLAN } from "@/lib/learn-data";
import { Analytics } from "@/components/Analytics";

const heading = Manrope({ variable: "--font-heading", subsets: ["latin"], display: "swap" });
const body = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const brand = Nunito({ variable: "--font-brand", weight: ["800", "900"], subsets: ["latin"], display: "swap" }); // logo wordmark only

/* EDIT: SEO + Open Graph defaults (each page can override its own title/description) */
export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Easy English Learning Online | SpeakEasy English",
    template: `%s | ${SITE.name}`,
  },
  description: "Easy English learning for India: one 15-minute lesson a day, every grammar topic explained simply, and live spoken English classes with trainers. Start free.",
  applicationName: "SpeakEasy English",
  keywords: ["easy English", "easy English learning", "learn English easily", "learn English online", "spoken English course online", "English speaking course in India", "English for beginners", "SpeakEasy English", "spoken English classes", "English speaking course", "communication skills", "public speaking", "interview preparation", "learn English online", "English grammar course"],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Easy English Learning Online | SpeakEasy English",
    description: SITE.tagline,
    locale: "en_IN",
    images: [{ url: "/images/og-image.png", width: 1200, height: 630, alt: "SpeakEasy: learn English online" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Search engine ownership checks (set on the host when you have them).
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined, other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined },
  // Installed from the home screen it opens full screen, like an app.
  appleWebApp: { capable: true, title: "SpeakEasy", statusBarStyle: "default" },
};

export const viewport: Viewport = { themeColor: "#124a31", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  const org = `${SITE.url}/#organization`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "EducationalOrganization", "@id": org, name: SITE.legalName, alternateName: SITE.name, url: SITE.url, logo: `${SITE.url}/icons/icon-512.png`, email: SITE.email, areaServed: "IN",
        description: "Easy English learning online: daily 15-minute lessons and live spoken English classes." },
      { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.legalName, alternateName: ["SpeakEasy", "Easy English Learning"], inLanguage: "en-IN", publisher: { "@id": org } },
      { "@type": "Course", "@id": `${SITE.url}/courses#course`, name: `${PLAN.name}: Spoken English Course`, url: `${SITE.url}/courses`, inLanguage: "en",
        description: "A 12-week online spoken English course that makes learning English easy: 15-minute daily lessons, every grammar topic, speaking practice and live classes.",
        provider: { "@id": org }, educationalLevel: "Beginner to Intermediate", isAccessibleForFree: true,
        offers: { "@type": "Offer", category: "Paid", price: PLAN.price, priceCurrency: "INR", url: `${SITE.url}/pricing` },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: "PT15M" } },
    ],
  };
  return (
    <html lang="en" className={`${heading.variable} ${body.variable} ${brand.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only z-[70] rounded-lg bg-brand-800 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}

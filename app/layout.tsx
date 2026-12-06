import type { Metadata, Viewport } from "next";
import { Heebo, Playpen_Sans_Hebrew } from "next/font/google";
import "./globals.css";

const display = Playpen_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const TITLE = "ברכה שטיינמץ - עיצובי בלונים לאירועים";
const DESCRIPTION =
  "ברכה שטיינמץ מעצבת בלונים לאירועים: קשתות, גרלנדות ופיסולי בלונים לימי הולדת, בר ובת מצווה, חתונות, בריתות ואירועי חברות. התאמה אישית והצעת מחיר ללא התחייבות.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | ברכה שטיינמץ" },
  description: DESCRIPTION,
  keywords: ["עיצובי בלונים", "בלונים לאירועים", "קשת בלונים", "עיצוב בלונים ליום הולדת", "בלונים לבר מצווה", "בלונים לחתונה", "ברכה שטיינמץ"],
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: "ברכה שטיינמץ - עיצובי בלונים",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#FFFAF3",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "ברכה שטיינמץ - עיצובי בלונים",
  description: DESCRIPTION,
  telephone: "+972534168871",
  url: SITE_URL,
  areaServed: "IL",
  inLanguage: "he",
  serviceType: ["עיצוב בלונים לאירועים", "קשתות בלונים", "גרלנדות בלונים"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-bold focus:text-cream"
        >
          דילוג לתוכן הראשי
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}

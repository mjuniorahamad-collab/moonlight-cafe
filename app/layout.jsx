import "./globals.css";
import RevealObserver from "../components/RevealObserver";
import { SITE } from "../lib/site";

// Public pages read admin-managed menu, gallery and settings from the database.
// Render them per request so admin changes appear without a redeploy.
export const dynamic = "force-dynamic";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Ajay Moonlit Resort & Restaurant — Dining • Banquets & Celebrations",
  description:
    "Restaurant dining, AC banquet halls and a celebration lawn on Kairana–Jhinjhana Link Road, Near Forest Department, Shamli (UP). Book tables, parties and events.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Ajay Moonlit Resort & Restaurant",
    description: "Dining • Banquets & Celebrations — Shamli, Uttar Pradesh",
    images: ["/media/01-night-exterior-main-led-sign.webp"],
  },
};

export const viewport = {
  themeColor: "#12161D",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: SITE.name,
  telephone: SITE.phoneRaw,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Forest Department, Kairana–Jhinjhana Link Road, Gagan Vihar",
    addressLocality: "Shamli",
    addressRegion: "Uttar Pradesh",
    postalCode: "247776",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RevealObserver />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

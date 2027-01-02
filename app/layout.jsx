import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-600.css";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/manrope/latin-700.css";
import "./globals.css";
import "./luxury.css";
import RevealObserver from "../components/RevealObserver";
import { SITE } from "../lib/site";

// Public pages read admin-managed menu, gallery and settings from the database.
// Render them per request so admin changes appear without a redeploy.
export const dynamic = "force-dynamic";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ajay-moonlit.vercel.app";
const siteDescription =
  "Restaurant dining, banquet halls and a celebration lawn on Kairana–Jhinjhana Link Road, Near Forest Department, Shamli (UP). Book tables, parties and events.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Ajay Moonlit Resort & Restaurant — Dining • Banquets & Celebrations",
  description: siteDescription,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ajay Moonlit Resort & Restaurant",
    title: "Ajay Moonlit Resort & Restaurant",
    description: "Dining • Banquets & Celebrations — Shamli, Uttar Pradesh",
    images: ["/media/10-dining-hall-lanterns-side-angle.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajay Moonlit Resort & Restaurant",
    description: "Dining • Banquets & Celebrations — Shamli, Uttar Pradesh",
    images: ["/media/10-dining-hall-lanterns-side-angle.webp"],
  },
};

export const viewport = {
  themeColor: "#f7f4ed",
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

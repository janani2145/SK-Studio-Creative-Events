import localFont from "next/font/local";
import "./globals.css";
import { brand } from "@/config/site";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";

// Manrope font is self-hosted (src/app/fonts)
const manrope = localFont({
  variable: "--font-manrope",
  display: "swap",
  src: [{ path: "./fonts/manrope-latin-wght-normal.woff2", weight: "200 800", style: "normal" }],
});


export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      "https://skcreativeevents.com"
  ),

  title: {
    default: `${brand.fullName} | Birthday & Event Decoration in ${brand.city}`,
    template: `%s | ${brand.name}`,
  },

  description:
    "Theme birthday decorations, wedding stage decoration, balloon arches, catering, photography and DJ services in Chennai. Make every celebration special with SK Creative Events.",

  keywords: [
    "SK Creative Events",
    "birthday decoration Chennai",
    "event planners Chennai",
    "first birthday decoration",
    "balloon decoration Chennai",
    "wedding stage decoration Chennai",
    "birthday decoration Ashok Nagar",
  ],

  openGraph: {
    title: `${brand.fullName} | Event Decoration in Chennai`,
    description: brand.tagline,
    url: "https://skcreativeevents.com",
    siteName: brand.fullName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/birthdays/birthday-17.jpg",
        width: 1200,
        height: 630,
        alt: "SK Creative Events birthday decoration",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};


export const viewport = {
  themeColor: "#131210",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={manrope.variable}>
      <body className="min-h-screen antialiased">
        <MotionProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}

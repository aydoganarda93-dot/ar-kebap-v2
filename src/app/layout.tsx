import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import BackToTop from "@/components/BackToTop";
import AuthProvider from "@/components/AuthProvider";
import { CartProvider } from "@/context/CartContext";

// JSON-LD Schema
const schemaData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "Es Ar Kebap",
  "image": "https://esarkebap.com.tr/images/hero-bg.jpg",
  "url": "https://esarkebap.com.tr",
  "telephone": "+905377782121",
  "email": "info@esarkebap.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Büyükdere, Atatürk Blv. 261/A",
    "addressLocality": "Odunpazarı",
    "addressRegion": "Eskişehir",
    "postalCode": "26040",
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 39.7562069,
    "longitude": 30.4922903
  },
  "servesCuisine": ["Kebap", "Türk Mutfağı", "Lahmacun", "İskender", "Döner"],
  "priceRange": "$$",
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "11:30",
      "closes": "22:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/es_arkebap",
    "https://www.facebook.com/esarkebap"
  ],
  "hasMenu": {
    "@type": "Menu",
    "url": "https://esarkebap.com.tr/#lezzetler"
  },
  "acceptsReservations": "True"
};

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esarkebap.com.tr"),
  title: {
    default: "Es Ar Kebap | Eskişehir'in Efsane Lezzeti",
    template: "%s | Es Ar Kebap",
  },
  description:
    "Kuşakların güvendiği lezzet, ustalığın adresi. Eskişehir'in en köklü kebapçısı Es Ar Kebap — Lahmacun, İskender, Lokum Kebap ve daha fazlası. Hemen rezervasyon yapın.",
  keywords: [
    "Es Ar Kebap",
    "Eskişehir kebap",
    "lahmacun",
    "iskender",
    "lokum kebap",
    "Eskişehir restoran",
    "kebapçı",
    "döner Eskişehir",
    "Odunpazarı kebap",
    "Eskişehir yemek",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Es Ar Kebap | Eskişehir'in Efsane Lezzeti",
    description:
      "Kuşakların güvendiği lezzet, ustalığın adresi. Eskişehir'in en köklü kebapçısı.",
    url: "https://esarkebap.com.tr",
    siteName: "Es Ar Kebap",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Es Ar Kebap | Eskişehir'in Efsane Lezzeti",
    description:
      "Kuşakların güvendiği lezzet, ustalığın adresi. Eskişehir'in en köklü kebapçısı.",
  },
  alternates: {
    canonical: "https://esarkebap.com.tr",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth text-[14px] md:text-[16px]">
      <body
        className={`${inter.variable} ${outfit.variable} font-body antialiased bg-surface-dark text-cream`}
      >
        <AuthProvider>
        <CartProvider>
        <SmoothScroll>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
          />
          {children}

          {/* Floating CTA Buttons — Always Visible */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          {/* WhatsApp Rezervasyon */}
            <a
              href="https://wa.me/905377782121?text=Merhaba%2C%20rezervasyon%20yapmak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              id="fab-whatsapp"
              className="group flex items-center gap-3 bg-bakir hover:bg-bakir-light text-surface-dark px-5 py-3.5 rounded-full shadow-[0_0_20px_rgba(193,122,58,0.3)] hover:shadow-[0_0_30px_rgba(193,122,58,0.5)] transition-all duration-300 hover:scale-105"
              aria-label="WhatsApp ile Rezervasyon Yap"
            >
            <svg
              className="w-6 h-6 flex-shrink-0"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="text-sm font-semibold hidden sm:inline">
              Rezervasyon
            </span>
          </a>

          {/* Yol Tarifi */}
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=39.7562069,30.4922903&destination_place_id=ChIJSfXD1Vc9zBQR9FWdo8KSaSU"
            target="_blank"
            rel="noopener noreferrer"
            id="fab-directions"
            className="group flex items-center gap-3 bg-surface border border-bakir/30 hover:border-bakir text-cream px-5 py-3.5 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105"
            aria-label="Yol Tarifi Al"
          >
            <svg
              className="w-6 h-6 flex-shrink-0 text-bakir"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <span className="text-sm font-semibold hidden sm:inline">
              Yol Tarifi
            </span>
          </a>
          </div>
          <BackToTop />
        </SmoothScroll>
        </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

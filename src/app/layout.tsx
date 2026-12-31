import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AREAS, BUSINESS, HOME_FAQS } from "@/data/business";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingRail } from "@/components/FloatingRail";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://govindaseptictankcleaners.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Govinda Septic Tank Cleaners | 24/7 Septic Cleaning in Hyderabad & Secunderabad",
    template: "%s | Govinda Septic Tank Cleaners",
  },
  description:
    "20+ years trusted septic tank cleaning services across Hyderabad & Secunderabad (Kokapet, Kukatpally, Miyapur, Gachibowli, Madhapur, Kondapur, LB Nagar, Uppal). 24/7 emergency vacuum pumping. Call +91 83092 21248.",
  keywords: [
    "septic tank cleaning Hyderabad",
    "septic tank cleaners Secunderabad",
    "Govinda Septic Tank Cleaners",
    "24 hour septic tank cleaning Kokapet",
    "septic tank pumping Gachibowli",
    "septic tank cleaning Kukatpally",
    "vacuum tanker septic cleaning Telangana",
    "high pressure sewer jetting Hyderabad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BUSINESS.name,
    title: "Govinda Septic Tank Cleaners | 24/7 Hyderabad & Secunderabad",
    description:
      "24-hour, 365-day septic tank cleaning, vacuum pumping & sewer jetting across Hyderabad & Secunderabad. Call +91 83092 21248.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Govinda Septic Tank Cleaners Vacuum Tanker Fleet in Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Govinda Septic Tank Cleaners | 24/7 Hyderabad",
    description:
      "20+ years experience. 24-hour emergency septic & non-hazardous pumping across Hyderabad & Secunderabad. Call +91 83092 21248.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    name: BUSINESS.name,
    description:
      "24-hour 365 days septic tank cleaning, high-pressure sewer jetting, and non-hazardous vacuum pumping services across Hyderabad, Secunderabad, and Telangana with 20+ years of experience.",
    telephone: BUSINESS.phoneDisplay,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/media/govinda-logo.webp`,
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kokapet, Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    areaServed: AREAS.map((a) => ({
      "@type": a.slug === "telangana" ? "State" : "Place",
      name: a.slug === "telangana" ? "Telangana" : `${a.name}, Hyderabad`,
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS.phoneDisplay,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-white text-[#0b0b0c] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingRail />
      </body>
    </html>
  );
}

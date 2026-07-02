import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  // Absolute base for og:image URLs — WhatsApp/Facebook crawlers require a
  // public https URL. Netlify injects URL at build time; NEXT_PUBLIC_SITE_URL
  // overrides it (set this if you use a custom domain not configured in Netlify).
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      process.env.URL ??
      "http://localhost:3000",
  ),
  title: "Academy — Best Tutoring for Elementary, Junior & Senior High, and Gap Year",
  description:
    "Achieve your highest potential with Academy — a trusted K-12 and university-prep learning center with experienced Super Teachers and a fun, interactive learning experience.",
  openGraph: {
    title: "Academy — Best Tutoring for Every Level",
    description:
      "Trusted K-12 and university-prep learning center with experienced Super Teachers and a fun, interactive learning experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

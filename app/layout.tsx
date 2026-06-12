import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const titleFont = Cormorant_Garamond({
  variable: "--font-title",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Prashali Skin Sciences | Dermatology & Aesthetics - Nelamangala, Bangalore",
  description:
    "Advanced dermatology and aesthetic care in Nelamangala, Bangalore. Expert consultations, laser treatments, skin rejuvenation, and personalized skincare solutions by Dr. Varsha R Koti.",
  keywords: [
    "Dermatology Bangalore",
    "Skin clinic Nelamangala",
    "Prashali Skin Sciences",
    "Dr. Varsha R Koti",
    "Skin treatment Bangalore",
    "Aesthetic clinic Bangalore",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Prashali Skin Sciences | Dermatology & Aesthetics - Nelamangala, Bangalore",
    description:
      "Expert dermatology and aesthetic care in Nelamangala, Bangalore with personalized treatment plans.",
    type: "website",
    locale: "en_US",
    siteName: "Prashali Skin Sciences",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prashali Skin Sciences | Dermatology & Aesthetics - Nelamangala, Bangalore",
    description:
      "Advanced dermatology and aesthetic care with personalized skincare solutions.",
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
  return (
    <html lang="en" className={`${titleFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

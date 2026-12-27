import type { Metadata } from "next";
import { Geist, Geist_Mono, Great_Vibes, Cormorant_Garamond, Playfair_Display, Lato, Prata, Manrope } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin"],
  weight: "400",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Memoraa' — Undangan Pernikahan Cetak & Digital Premium",
  description: "Template undangan pernikahan cetak & online premium. Detil eksklusif untuk hari istimewa Anda.",
  keywords: ["undangan pernikahan", "template undangan", "wedding invitation", "undangan cetak", "undangan digital", "kartu pernikahan"],
  authors: [{ name: "Memoraa'" }],
  icons: {
    icon: "/ring.png",
  },
  openGraph: {
    title: "Memoraa' — Undangan Pernikahan Cetak & Digital Premium",
    description: "Koleksi template undangan cetak & digital elegan untuk hari istimewa Anda.",
    siteName: "Memoraa'",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Memoraa' — Undangan Pernikahan Cetak & Digital Premium",
    description: "Koleksi template undangan cetak & digital elegan untuk hari istimewa Anda.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${greatVibes.variable} ${cormorant.variable} ${playfair.variable} ${lato.variable} ${prata.variable} ${manrope.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { SITE } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} | Carrickfergus Hair Salon`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Award-winning hair salon in Carrickfergus, Northern Ireland. Cuts, colour, balayage, treatments and bridal styling. Walk-ins welcome.",
  keywords: [
    "hair salon",
    "Carrickfergus",
    "Northern Ireland",
    "balayage",
    "hair colour",
    "bridal hair",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-white font-sans">
        <Navigation transparent />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

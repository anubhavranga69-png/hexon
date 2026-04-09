import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Hexon | Precision Aluminium Honeycomb Engineering",
  description:
    "Hexon Industries LLP manufactures aerospace-grade aluminium honeycomb panels for luxury architecture and high-performance industrial interiors.",
  keywords:
    "aluminium honeycomb, architectural panels, luxury interiors, aerospace engineering, sustainable building",
  openGraph: {
    title: "Hexon | Precision Aluminium Honeycomb Engineering",
    description:
      "Crafting the future of structural surfaces with aerospace-grade aluminium honeycomb technology.",
    type: "website",
    url: "https://hexon.world",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  );
}

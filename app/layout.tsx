import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "BUDLEWSKI Taxi Bagażowe Białystok | Przeprowadzki i Transport",
  description: "Bagażówka Białystok - szybkie i bezpieczne przeprowadzki, transport mebli, AGD, RTV i palet do 3 ton. Białystok i woj. podlaskie. Zadzwoń: 509 034 231.",
  keywords: "taxi bagażowe białystok, bagażówka białystok, przeprowadzki białystok, transport białystok, przewóz mebli białystok",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl" className="scroll-smooth">
      <body className={`${inter.variable} ${outfit.variable} antialiased bg-[#0a0a0a] text-white font-sans`}>
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Outfit, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500"]
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"]
});

export const metadata: Metadata = {
  title: "Aura | The Ultimate Beauty-Tech Hair Dryer",
  description: "Experience the next generation of hair care. The Aura Hair Dryer combines intelligent heat design with elegant styling for a perfect finish every time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${cormorant.variable}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

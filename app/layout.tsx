import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARMA Clothing | Modest Fashion",
  description: "Pick Your Modest Clothes At the Perfect Time!",
};

import { TopBar } from "@/components/TopBar";
import { CartProvider } from "@/context/CartContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} antialiased pt-20 overflow-x-hidden`} // Added pt-20 for topbar space
      >
        <ThemeProvider>
          <LanguageProvider>
            <CartProvider>
              <TopBar />
              {children}
            </CartProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

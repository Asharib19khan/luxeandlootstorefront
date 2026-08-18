import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { CartDrawer } from "@/components/CartDrawer";
import LenisProvider from "@/components/LenisProvider";
import { FilmGrain } from "@/components/FilmGrain";
import { LiquidGoldCursor } from "@/components/LiquidGoldCursor";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Luxe & Loot | Haute Joaillerie & Permanent Jewelry Pakistan",
  description: "Cute, minimal, dainty everyday wear jewelry. Waterproof, tarnish-free rings, necklaces, earrings, and permanent jewelry kits. Delivering across Karachi, Lahore, Islamabad, and all over Pakistan.",
  keywords: ["tarnish free jewelry pakistan", "permanent jewelry karachi", "waterproof jewelry", "dainty everyday wear", "couple matching rings", "charm studio lahore", "Luxe & Loot"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-[#FAFAFA] text-[#1A1A1A] flex flex-col min-h-screen`}>
          <FilmGrain />
          <LiquidGoldCursor />
          <LenisProvider>
            <CartProvider>
              <WishlistProvider>
                {/* Navigation Bar */}
                <TopNav />
                
                {/* Slide-out Cart */}
                <CartDrawer />

                {/* Main Content */}
                <main className="flex-grow">
                  {children}
                </main>

                {/* Luxury Footer */}
                <Footer />
              </WishlistProvider>
            </CartProvider>
          </LenisProvider>
      </body>
    </html>
  );
}

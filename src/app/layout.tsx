import { Suspense } from "react";
import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk, Syne, Poppins } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});
const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "400", "500", "600", "700"] });

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Oyinfab // Modern Editorial Fashion & Custom Studio",
  description:
    "Oyinfab high-fashion menswear, essentials, and custom mannequin studio crafted in crisp white, samurai blue, obsidian black, and metallic gold.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${poppins.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#24211e] font-sans overflow-x-hidden">
        <AuthProvider>
          <StoreProvider>
            <CartProvider>
              <Suspense fallback={null}>
                <Navbar />
              </Suspense>
              <Suspense
                fallback={
                  <div className="flex-1 bg-white px-6 py-16 font-mono text-xs text-[#302b27]">
                    Loading Oyinfab...
                  </div>
                }
              >
                <main className="flex-1">{children}</main>
              </Suspense>
              <Suspense fallback={null}>
                <Footer />
              </Suspense>
              <CartDrawer />
            </CartProvider>
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

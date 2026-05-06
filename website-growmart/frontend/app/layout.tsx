import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/lib/cart";

export const metadata: Metadata = {
  title: "GrowMart | Gardening Supplies",
  description: "Gardening equipment, flowers, pots, and essentials."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="container-page py-10">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}


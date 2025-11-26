import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ConditionalLayout } from "@/components/Layout/ConditionalLayout";
import { MobileMenu } from "@/components/Layout/MobileMenu";
import { CartDrawer } from "@/components/Cart/CartDrawer";
import { ToastContainer } from "@/components/UI/Toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Lumière - Your Personal AI Jeweler",
  description: "A futuristic, conversational AI jewelry shopping experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
        style={{
          fontFamily: 'var(--font-sans)',
        }}
      >
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
        <MobileMenu />
        <CartDrawer />
        <ToastContainer />
      </body>
    </html>
  );
}

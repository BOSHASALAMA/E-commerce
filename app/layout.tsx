import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../_components/Header";
import { Toaster } from "sonner";
import { CartProvider } from "@/Context/context";
import { SpeedInsights } from "@vercel/speed-insights/next"
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orvex E-Shop",
  description: "E-commerce App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className='bg-background text-foreground transition-colors duration-200 overflow-x-hidden'>
          <CartProvider>
            <Header/>
            {children}
            <SpeedInsights />
            <Toaster/>
          </CartProvider>
      </body>
    </html>
  );
}

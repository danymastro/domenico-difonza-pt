import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SitePreloader } from "@/components/SitePreloader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DFD Studio | Studio di Consulenze Fitness, Longevity & Wellness",
  description: "Studio di consulenza fitness a Campobasso, attivo online e in presenza. Allenamento personalizzato, nutrizione, postura e longevity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#FAFAFA] text-[#111111] selection:bg-neutral-200 selection:text-black`}
      >
        <SitePreloader />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
        <Script id="nexgym-beacon" strategy="afterInteractive">
          {`navigator.sendBeacon("https://nexgym.eu/v1/visita/8rlkaBaYllId");`}
        </Script>
      </body>
    </html>
  );
}

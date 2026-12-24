import type { Metadata } from "next";
import { Hind_Siliguri, Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { Providers } from "@/components/providers";
import { DynamicBlueprintBackground } from "@/components/DynamicBlueprintBackground";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CvModal } from "@/components/CvModal";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-newsreader",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Sams Mohammad Shimul — Civil Engineering Portfolio",
  description:
    "BSc in Civil Engineering undergraduate at University of Asia Pacific (UAP, CGPA 3.94). Focused on 3D printed concrete (3DPC), structural behavior, geotechnical engineering, and climate-resilient infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${inter.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative flex min-h-screen flex-col">
        <Providers>
          <DynamicBlueprintBackground />
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
          <CvModal />
        </Providers>
      </body>
    </html>
  );
}

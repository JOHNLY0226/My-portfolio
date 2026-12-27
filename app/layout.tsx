import type { Metadata } from "next";
import { Oswald, Playfair_Display, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import ClientBody from "@/components/layout/ClientBody";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Johnly Carable — Portfolio",
  description: "Full-stack developer and IT student portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${playfair.variable} ${inter.variable} ${dancingScript.variable} h-full antialiased`}
    >
      <ClientBody>
        {children}
      </ClientBody>
    </html>
  );
}

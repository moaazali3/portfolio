import type { Metadata } from "next";
import { Archivo_Black, Inter } from "next/font/google";
import "./globals.css";
import EmberCursor from "@/components/EmberCursor";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import TopBar from "@/components/TopBar";

const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Moaaz Ali - Industrial Portfolio",
  description: "Portfolio of Moaaz Ali",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${archivoBlack.variable} ${inter.variable}`}>
      <body style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
        <SmoothScroll>
          <ScrollProgress />
          <TopBar />
          <EmberCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

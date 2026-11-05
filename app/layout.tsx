import type { Metadata, Viewport } from "next";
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

export const viewport: Viewport = {
  themeColor: "#0B0B0D",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Moaaz Ali | Software Engineer & Systems Builder",
  description:
    "Interactive engineering workshop and technical case studies of Moaaz Ali — software engineer specializing in resilient full-stack architectures, high-throughput systems, and precision web experiences.",
  keywords: [
    "Moaaz Ali",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "Three.js",
    "Portfolio",
  ],
  authors: [{ name: "Moaaz Ali" }],
  openGraph: {
    title: "Moaaz Ali | Software Engineer & Systems Builder",
    description:
      "Interactive 3D engineering workshop and technical case studies by Moaaz Ali.",
    type: "website",
    locale: "en_US",
  },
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

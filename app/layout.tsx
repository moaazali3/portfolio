import type { Metadata, Viewport } from "next";
import { Archivo_Black, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import TopBar from "@/components/TopBar";
import MotionGate from "@/components/MotionGate";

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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://moaazali.dev"
  ),
  title: "Moaaz Ali | Backend Developer & Systems Builder",
  description:
    "Backend Developer and Systems Builder engineering high-throughput platforms, 4-layer Clean Architectures, and interactive systems that run. Precision full-stack systems across .NET, TypeScript, and WebGL (AR/EN aware).",
  keywords: [
    "Moaaz Ali",
    "Backend Developer",
    "Systems Builder",
    "Software Engineer",
    ".NET",
    "ASP.NET Core",
    "Clean Architecture",
    "TypeScript",
    "Next.js",
    "Three.js",
    "QC.System",
    "Ludova",
    "FPL Scout",
  ],
  authors: [{ name: "Moaaz Ali" }],
  openGraph: {
    title: "Moaaz Ali | Backend Developer & Systems Builder",
    description:
      "Backend Developer building systems that run. Enterprise architectures, high-throughput engines, and precision engineering case studies.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/assets/harvest/projects/qc/qc_homepage.webp",
        width: 1200,
        height: 630,
        alt: "Moaaz Ali · Systems Builder & Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moaaz Ali | Backend Developer & Systems Builder",
    description:
      "Backend Developer building systems that run. Enterprise architectures and precision systems.",
    images: ["/assets/harvest/projects/qc/qc_homepage.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivoBlack.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;try{if(!window.matchMedia||!window.matchMedia("(prefers-reduced-motion: reduce)").matches){d.setAttribute("data-motion","ready");}}catch(e){d.setAttribute("data-motion","ready");}window.setTimeout(function(){if(!d.hasAttribute("data-motion-mounted")){d.removeAttribute("data-motion");}},6000);})();`,
          }}
        />
        <MotionGate />
        <SmoothScroll>
          <ScrollProgress />
          <TopBar />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

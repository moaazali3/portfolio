import type { Metadata } from "next";
import "./globals.css";
import EmberCursor from "@/components/EmberCursor";

export const metadata: Metadata = {
  title: "Industrial Portfolio - Ember Cursor Test",
  description: "Isolated Ember Cursor Feature Test",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ backgroundColor: "#0B0B0D", color: "#D2D2D6", minHeight: "100vh" }}>
        <EmberCursor />
        {children}
      </body>
    </html>
  );
}


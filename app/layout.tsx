import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHRONOS — Precision Beyond Time",
  description: "Luxury Swiss watch manufacture. Since 1872. In-house movements, lifetime certification, uncompromising precision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ background: "#0c0b09" }}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AA7 — Adhamov Abdurahmon | Digital Portfolio",
  description:
    "Adhamov Abdurahmon — web developer va AI creator. Zamonaviy veb-saytlar, raqamli mahsulotlar va kreativ texnologiyalar.",
  applicationName: "AA7 Portfolio",
  keywords: ["AA7", "Adhamov Abdurahmon", "web developer", "AI creator", "portfolio"],
  openGraph: {
    title: "AA7 — G‘oyalarni raqamli tajribaga aylantiramiz",
    description: "Web development · Digital experiences · AI creativity",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080a0f"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

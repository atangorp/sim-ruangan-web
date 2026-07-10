import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIM Peminjaman Ruangan — Universitas Negeri Surabaya",
  description:
    "Sistem Informasi Manajemen Peminjaman Ruangan kampus UNESA. Ajukan reservasi ruang kuliah, laboratorium, dan aula secara online — terintegrasi dengan notifikasi Telegram otomatis.",
  keywords: [
    "peminjaman ruangan",
    "reservasi ruang kuliah",
    "UNESA",
    "sistem informasi",
    "booking ruangan kampus",
  ],
  authors: [{ name: "Universitas Negeri Surabaya" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b2a88",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <head>
        {/* Load Inter font from Google Fonts CDN — works even if build can't reach fonts.googleapis.com */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIM Peminjaman Ruangan — Universitas",
  description: "Sistem Informasi Manajemen Peminjaman Ruangan Universitas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}

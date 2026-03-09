import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Riko's Collection",
  description: "Cute Korean Fashion Shop - Trendy Korean style outfits, skirts, shoes and more.",
  keywords: "korean fashion, cute outfits, skirts, shoes, girls fashion, Riko collection",
  authors: [{ name: "Riko's Collection" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
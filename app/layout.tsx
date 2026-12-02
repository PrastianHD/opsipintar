import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.OPSI_SITE_URL || "https://opsipintar.site"),
  title: "OpsiPintar — Katalog Produk Pilihan",
  description: "Jelajahi kurasi produk OpsiPintar untuk rumah, fashion, dan gadget. Temukan rekomendasi di Shopee dan TikTok Shop.",
  openGraph: {
    title: "OpsiPintar — Katalog Produk Pilihan",
    description: "Kurasi produk untuk rumah, fashion, dan gadget.",
    type: "website",
    locale: "id_ID",
    images: [{ url: "/brand/social.png", width: 1200, height: 630 }],
  },
  icons: { icon: "/brand/mark.svg", apple: "/brand/avatar.png" },
}

export const viewport: Viewport = { themeColor: "#F7F8F2" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

import { ArrowUpRight } from "lucide-react"
import { Brand } from "@/components/brand"

const channels = [
  ["Shopee", "https://shopee.co.id/opsipintar"],
  ["TikTok", "https://www.tiktok.com/@opsipintar"],
  ["Instagram", "https://instagram.com/opsipintar"],
]

export function SiteFooter() {
  return (
    <footer id="tentang" className="catalog-footer">
      <div className="catalog-wrap">
        <div className="catalog-footer-layout">
          <div><Brand inverse /><p>Katalog rekomendasi dari tim OpsiPintar.</p></div>
          <nav aria-label="Kanal OpsiPintar">
            {channels.map(([label, url]) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label} <ArrowUpRight size={14} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
        <div className="catalog-footer-note">
          <p>OpsiPintar dapat menerima komisi dari pembelian melalui tautan afiliasi. Harga dan stok mengikuti marketplace.</p>
          <p>© {new Date().getFullYear()} OpsiPintar</p>
        </div>
      </div>
    </footer>
  )
}

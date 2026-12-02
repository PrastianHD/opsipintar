import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowUpRight, Search, Sparkles } from "lucide-react"
import { Brand } from "@/components/brand"

export function CatalogHeader({ search, category }: { search: string; category: string }) {
  return (
    <header className="catalog-header">
      <div className="catalog-wrap catalog-nav">
        <Link href="/" className="brand-link"><Brand /></Link>
        <form action="/#katalog" className="catalog-search" role="search">
          <Search size={18} aria-hidden="true" />
          <input key={search} type="search" name="q" defaultValue={search} placeholder="Ketik OP-002, 002, atau nama produk…" aria-label="Cari berdasarkan kode atau nama produk" maxLength={120} />
          {category !== "Semua" && <input type="hidden" name="category" value={category} />}
          <button type="submit">Cari</button>
        </form>
        <nav className="catalog-nav-links" aria-label="Navigasi utama">
          <a href="#katalog">Katalog</a>
          <a href="#tentang">Tentang <ArrowUpRight size={14} aria-hidden="true" /></a>
        </nav>
      </div>
    </header>
  )
}

export function CatalogHero() {
  return (
    <section className="catalog-hero" aria-labelledby="catalog-hero-title">
      <div className="catalog-hero-visual">
        <Image src="/editorial/hero.webp" alt="" fill sizes="(max-width: 650px) 100vw, 70vw" preload className="catalog-hero-image" />
      </div>
      <div className="catalog-hero-copy">
        <p className="catalog-eyebrow"><Sparkles size={15} aria-hidden="true" /> KURASI OPSIPINTAR</p>
        <h1 id="catalog-hero-title">Pilihan pintar<br />buat sehari-hari.</h1>
        <p className="catalog-hero-description">Temukan rekomendasi untuk rumah, gaya, dan gadget. Cek produknya langsung di Shopee.</p>
        <a href="#katalog" className="catalog-hero-cta">Jelajahi katalog <ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  )
}

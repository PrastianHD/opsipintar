import Link from "next/link"
import { CircleAlert, X } from "lucide-react"
import { CatalogHeader, CatalogHero } from "@/components/catalog-header"
import { SiteFooter } from "@/components/site-footer"
import { CatalogFilters } from "@/components/catalog-filters"
import { ProductGrid } from "@/components/product-grid"
import { getCatalog } from "@/lib/catalog"
import { displayCategory } from "@/lib/types"
import { catalogHref } from "@/lib/catalog-links"

type Query = { q?: string | string[]; category?: string | string[] }

export default async function CatalogPage({ searchParams }: { searchParams: Promise<Query> }) {
  const { q, category: rawCategory } = await searchParams
  const search = typeof q === "string" ? q.trim().slice(0, 120) : ""
  const category = typeof rawCategory === "string" && rawCategory ? displayCategory(rawCategory) : "Semua"
  const { products, total, demo, failed } = await getCatalog({ search, category })
  const filtered = Boolean(search || category !== "Semua")

  return (
    <>
      <CatalogHeader search={search} category={category} />
      <main className="catalog-wrap catalog-main">
        <CatalogHero />
        <section id="katalog" className="catalog-section" aria-labelledby="catalog-title">
          <div className="catalog-section-heading">
            <div>
              <h2 id="catalog-title">{search ? "Hasil pencarian" : category !== "Semua" ? category : "Katalog pilihan"}</h2>
              {search && <p>Pencarian untuk “{search}”</p>}
            </div>
            {!failed && <span className="catalog-count">{total} produk</span>}
          </div>
          <CatalogFilters category={category} search={search} />
          {filtered && <Link className="catalog-clear" href={catalogHref()}><X size={15} aria-hidden="true" /> Hapus filter</Link>}
          {demo && <p className="catalog-demo" role="status">Mode demo · Foto dan harga adalah contoh. Tombol Shopee membuka pencarian produk.</p>}
          {failed ? (
            <div className="catalog-empty" role="status"><CircleAlert size={29} aria-hidden="true" /><h3>Katalog belum bisa dimuat</h3><p>Muat ulang halaman untuk mencoba lagi.</p></div>
          ) : (
            <ProductGrid key={JSON.stringify([search, category])} products={products} total={total} search={search} category={category} demo={demo} />
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

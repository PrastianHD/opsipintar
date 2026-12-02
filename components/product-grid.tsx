"use client"

import { useRef, useState } from "react"
import { ArrowDown, LoaderCircle, PackageSearch } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/types"

export function ProductGrid({
  products: initialProducts, total, search, category, demo,
}: { products: Product[]; total: number; search: string; category: string; demo: boolean }) {
  const [products, setProducts] = useState(initialProducts)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(initialProducts.length < total)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const requestPending = useRef(false)

  async function loadMore() {
    if (requestPending.current) return
    requestPending.current = true
    setLoading(true)
    setError(false)
    try {
      const params = new URLSearchParams({ page: String(page + 1), q: search, category })
      const response = await fetch(`/api/products?${params}`)
      if (!response.ok) throw new Error("Katalog belum bisa dimuat")
      const nextProducts: Product[] = await response.json()
      const seen = new Set(products.map((product) => product.id))
      const combined = [...products, ...nextProducts.filter((product) => !seen.has(product.id))]
      setProducts(combined)
      setPage(page + 1)
      setHasMore(nextProducts.length > 0 && combined.length < total)
    } catch {
      setError(true)
    } finally {
      requestPending.current = false
      setLoading(false)
    }
  }

  if (!products.length) {
    return (
      <div className="catalog-empty">
        <PackageSearch size={31} aria-hidden="true" />
        <h3>{search || category !== "Semua" ? "Produk tidak ditemukan" : "Belum ada produk"}</h3>
        <p>{search || category !== "Semua" ? "Coba kata kunci atau kategori lain." : "Cek kembali untuk melihat rekomendasi terbaru."}</p>
      </div>
    )
  }

  return (
    <>
      <div className="catalog-grid">
        {products.map((product) => <ProductCard key={product.id} product={product} demo={demo} />)}
      </div>
      {hasMore && (
        <div className="catalog-more">
          {error && <p role="alert">Produk berikutnya belum bisa dimuat. Coba lagi.</p>}
          <button onClick={loadMore} disabled={loading}>
            {loading ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <ArrowDown size={17} aria-hidden="true" />}
            {loading ? "Memuat produk…" : "Muat produk lainnya"}
          </button>
        </div>
      )}
    </>
  )
}

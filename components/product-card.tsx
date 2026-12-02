"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, ShoppingBag } from "lucide-react"
import { ProductModal } from "@/components/product-modal"
import { ProductPhoto } from "@/components/product-photo"
import { externalUrl } from "@/lib/catalog-links"
import { priceFormat } from "@/lib/price"
import { productCode } from "@/lib/product-code"
import { displayCategory, type Product } from "@/lib/types"

export function ProductCard({ product, demo }: { product: Product; demo: boolean }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  function showDetails(event: React.MouseEvent<HTMLButtonElement>) {
    trigger.current = event.currentTarget
    setOpen(true)
  }
  const shopee = externalUrl(product.shopee_url)
  return (
    <article className="catalog-card">
      <button type="button" className="product-photo" onClick={showDetails} aria-label={`Lihat detail ${product.title}`}>
        <ProductPhoto url={product.image_url} title={product.title} sizes="(max-width: 650px) 50vw, (max-width: 950px) 33vw, 25vw" />
        {product.is_featured && <span className="product-badge">Pilihan kurator</span>}
        {product.is_trending && !product.is_featured && <span className="product-badge">Sedang populer</span>}
        <span className="product-open"><ArrowUpRight size={17} aria-hidden="true" /></span>
      </button>
      <div className="product-body">
        {productCode(product.product_number) && <p className="product-category"><strong>{productCode(product.product_number)}</strong></p>}
        <p className="product-category">{displayCategory(product.category)}</p>
        <h3><button type="button" onClick={showDetails}>{product.title}</button></h3>
        <p className="product-price">{priceFormat.format(product.price)}</p>
        {shopee ? (
          <a className="product-shopee" href={shopee} target="_blank" rel="noopener noreferrer sponsored">
            <ShoppingBag size={16} aria-hidden="true" /> {demo ? "Cari di Shopee" : "Cek di Shopee"} <ArrowUpRight className="product-cta-arrow" size={15} aria-hidden="true" />
          </a>
        ) : (
          <button className="product-secondary" type="button" onClick={showDetails}>Lihat detail <ArrowUpRight size={15} aria-hidden="true" /></button>
        )}
      </div>
      <ProductModal product={product} demo={demo} open={open} onOpenChange={setOpen} restoreFocus={() => trigger.current?.focus()} />
    </article>
  )
}

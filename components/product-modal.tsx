"use client"

import { ArrowUpRight, ShoppingBag, X } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { ProductPhoto } from "@/components/product-photo"
import { priceFormat } from "@/lib/price"
import { productCode } from "@/lib/product-code"
import { externalUrl } from "@/lib/catalog-links"
import { displayCategory, type Product } from "@/lib/types"

export function ProductModal({
  product, demo, open, onOpenChange, restoreFocus,
}: { product: Product; demo: boolean; open: boolean; onOpenChange: (open: boolean) => void; restoreFocus: () => void }) {
  const shopee = externalUrl(product.shopee_url)
  const links = [
    { label: "Cek di TikTok Shop", url: externalUrl(product.tiktok_url), sponsored: true },
    { label: "Cek marketplace lain", url: externalUrl(product.others_url), sponsored: true },
    { label: "Lihat ulasan", url: externalUrl(product.review_url), sponsored: false },
  ]
  const hasMarketplace = shopee || links.some(({ sponsored, url }) => sponsored && url)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="product-dialog" showCloseButton={false}
        {...(!product.description && { "aria-describedby": undefined })}
        onCloseAutoFocus={(event) => { event.preventDefault(); restoreFocus() }}>
        <DialogClose type="button" className="z-10" aria-label="Tutup detail"><X size={19} aria-hidden="true" /></DialogClose>
        <div className="product-dialog-photo">
          <ProductPhoto url={product.image_url} title={product.title} sizes="(max-width: 640px) 90vw, 360px" />
        </div>
        <div className="product-dialog-body">
          {productCode(product.product_number) && <p className="product-category"><strong>{productCode(product.product_number)}</strong></p>}
          <p className="product-category">{displayCategory(product.category)}</p>
          <DialogTitle className="product-dialog-title">{product.title}</DialogTitle>
          <p className="product-price">{priceFormat.format(product.price)}</p>
          {product.description && <DialogDescription className="product-dialog-description">{product.description}</DialogDescription>}
          <div className="product-dialog-actions">
            {shopee && <a className="product-shopee" href={shopee} target="_blank" rel="noopener noreferrer sponsored"><ShoppingBag size={18} aria-hidden="true" /> {demo ? "Cari di Shopee" : "Cek di Shopee"} <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {links.map(({ label, url, sponsored }) => url && (
              <a className="product-secondary" key={label} href={url} target="_blank" rel={sponsored ? "noopener noreferrer sponsored" : "noopener noreferrer"}>{label} <ArrowUpRight size={16} aria-hidden="true" /></a>
            ))}
          </div>
          <p className="product-dialog-note">{demo ? "Foto dan harga merupakan contoh." : hasMarketplace ? "Harga dan stok mengikuti marketplace. Tautan belanja dapat menghasilkan komisi untuk OpsiPintar." : "Tautan belanja belum tersedia."}</p>
        </div>
      </DialogContent>
    </Dialog>
  )
}

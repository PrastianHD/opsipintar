"use client"

import { useState } from "react"
import Image from "next/image"
import { ShoppingBag } from "lucide-react"
import { sanitizeImageUrl } from "@/lib/image-url"

export function ProductPhoto({ url, title, sizes }: { url: string | null; title: string; sizes: string }) {
  const [failed, setFailed] = useState(false)
  const source = sanitizeImageUrl(url)
  if (!source || failed) {
    return <div className="product-photo-placeholder" role="img" aria-label="Foto produk tidak tersedia"><ShoppingBag size={32} aria-hidden="true" /></div>
  }
  return <Image src={source} alt={title} fill sizes={sizes} unoptimized={source.startsWith("http")} onError={() => setFailed(true)} />
}

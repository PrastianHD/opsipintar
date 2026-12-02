import { createClient } from "@/lib/supabase/server"
import { parseProductNumber, productSearchFilter } from "@/lib/product-code"
import { matchingCategories, type Product } from "@/lib/types"

const PAGE_SIZE = 20

type CatalogQuery = { search?: string; category?: string; page?: number }

const demoItems = [
  ["Tumbler Insulasi dengan Handle", "Rumah", "tumbler", 79000, "Tumbler berpegangan dengan tutup untuk dibawa beraktivitas."],
  ["Headphone Wireless Over-Ear", "Gadget", "headphones", 189000, "Headphone nirkabel dengan bantalan over-ear dan warna krem."],
  ["Canvas Tote Bag Daily", "Opsi Fashion", "tote", 49000, "Tas kanvas untuk membawa barang sehari-hari."],
  ["Air Fryer Compact", "Kebutuhan Dapur", "air-fryer", 329000, "Air fryer ringkas dengan kenop dan laci tarik."],
] as const

export async function getCatalog({ search = "", category = "Semua", page = 1 }: CatalogQuery) {
  const demo = process.env.OPSI_DEMO === "1"
  const from = (page - 1) * PAGE_SIZE
  if (demo) {
    const products: Product[] = demoItems.map(([title, category, image, price, description], index) => ({
      id: image, product_number: index + 1, title, category, price, description, image_url: `/editorial/${image}.webp`,
      shopee_url: `https://shopee.co.id/search?keyword=${encodeURIComponent(title)}`,
      tiktok_url: null, others_url: null, review_url: null,
      created_at: "2026-12-02T00:00:00Z", is_featured: index === 0,
    }))
    const filtered = products.filter((product) =>
      (category === "Semua" || product.category === category) &&
      (product.product_number === parseProductNumber(search) ||
        [product.title, product.description].some((value) => value.toLowerCase().includes(search.trim().toLowerCase()))),
    )
    return { products: filtered.slice(from, from + PAGE_SIZE), total: filtered.length, demo, failed: false }
  }

  try {
    const supabase = await createClient()
    let query = supabase.from("products").select("*", { count: "exact" })
      .order("created_at", { ascending: false }).order("id", { ascending: false })
      .range(from, from + PAGE_SIZE - 1)

    if (category !== "Semua") query = query.in("category", matchingCategories(category))
    if (search.trim()) query = query.or(productSearchFilter(search))
    const { data, count, error } = await query
    if (error) throw error
    return { products: (data ?? []) as Product[], total: count ?? 0, demo, failed: false }
  } catch {
    return { products: [], total: 0, demo, failed: true }
  }
}

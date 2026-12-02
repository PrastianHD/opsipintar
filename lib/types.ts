export type Product = {
  id: string
  product_number?: number
  title: string
  description: string
  price: number
  category: string
  image_url: string | null
  shopee_url: string | null
  tiktok_url: string | null
  others_url: string | null
  review_url: string | null
  created_at: string
  is_trending?: boolean
  is_featured?: boolean
}

export const CATEGORIES = [
  'Semua',
  'Viral',
  'Gadget',
  'Rumah',
  'Fashion Cowok',
  'Fashion Cewek',
  'Kebutuhan Dapur',
  'Digital',
  'Opsi Lainnya',
  'Opsi Fashion',
] as const

export type Category = (typeof CATEGORIES)[number]

// ── Supabase migration hint ───────────────────────────────────────────────────
// Run this in your Supabase SQL editor to add the new columns:
//
// ALTER TABLE products
//   ADD COLUMN IF NOT EXISTS is_trending   boolean DEFAULT false,
//   ADD COLUMN IF NOT EXISTS is_featured   boolean DEFAULT false,
//   ADD COLUMN IF NOT EXISTS review_url    text,
//   ADD COLUMN IF NOT EXISTS others_url    text;
const legacyCategories = new Map([
  ["Opsi Viral", "Viral"],
  ["Opsi Gadget", "Gadget"],
  ["Opsi Rumah", "Rumah"],
])

export function displayCategory(category: string) {
  return legacyCategories.get(category) ?? category
}

export function matchingCategories(category: string) {
  const current = displayCategory(category)
  return [current, ...[...legacyCategories].filter(([, name]) => name === current).map(([legacy]) => legacy)]
}

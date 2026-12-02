import Link from "next/link"
import { Boxes, CookingPot, Flame, House, LayoutGrid, Monitor, Shirt, ShoppingBag, Smartphone, Sparkles } from "lucide-react"
import { catalogHref } from "@/lib/catalog-links"
import { CATEGORIES } from "@/lib/types"

const categoryIcons = [LayoutGrid, Flame, Smartphone, House, Shirt, ShoppingBag, CookingPot, Monitor, Boxes, Sparkles]

export function CatalogFilters({ category, search }: { category: string; search: string }) {
  return (
    <nav className="catalog-categories" aria-label="Kategori produk">
      {CATEGORIES.map((name, index) => {
        const Icon = categoryIcons[index]
        return (
          <Link key={name} href={catalogHref(search, name)} aria-current={category === name ? "true" : undefined}>
            <Icon size={17} aria-hidden="true" /> {name}
          </Link>
        )
      })}
    </nav>
  )
}

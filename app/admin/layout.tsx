"use client"

import { usePathname, useRouter } from "next/navigation"
import { ArrowUpRight, LayoutDashboard, LogOut, Plus, PanelLeft, X } from "lucide-react"
import Link from "next/link"
import { useState, useTransition } from "react"
import { Brand } from "@/components/brand"
import { createClient } from "@/lib/supabase/client"

const navigation = [
  { href: "/admin/dashboard", label: "Daftar produk", icon: LayoutDashboard },
  { href: "/admin/add-product", label: "Tambah produk", icon: Plus },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [loggingOut, startLogout] = useTransition()
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoutError, setLogoutError] = useState(false)

  if (pathname === "/admin/login") return children

  function handleLogout() {
    setLogoutError(false)
    startLogout(async () => {
      try {
        const { error } = await createClient().auth.signOut()
        if (error) throw error
        router.replace("/admin/login")
        router.refresh()
      } catch {
        setLogoutError(true)
      }
    })
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <Link href="/admin/dashboard" onClick={() => setMenuOpen(false)}><Brand inverse /></Link>
          <button type="button" className="admin-menu-toggle" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-controls="admin-nav" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} aria-hidden="true" /> : <PanelLeft size={21} aria-hidden="true" />}
          </button>
        </div>
        <div id="admin-nav" className={`admin-sidebar-content ${menuOpen ? "is-open" : ""}`}>
          <nav aria-label="Navigasi admin">
            {navigation.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href === "/admin/dashboard" && pathname.startsWith("/admin/edit-product"))
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>
                  <Icon size={18} aria-hidden="true" /> {label}
                </Link>
              )
            })}
            <Link href="/" onClick={() => setMenuOpen(false)}><ArrowUpRight size={18} aria-hidden="true" /> Lihat katalog</Link>
          </nav>
          <div className="admin-sidebar-bottom">
            {logoutError && <p role="alert" className="text-sm mb-2">Gagal keluar. Coba lagi.</p>}
            <button type="button" onClick={handleLogout} disabled={loggingOut}><LogOut size={18} aria-hidden="true" /> {loggingOut ? "Keluar…" : "Keluar"}</button>
          </div>
        </div>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  )
}

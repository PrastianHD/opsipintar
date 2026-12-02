"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Suspense, useState } from "react"
import { Mail, Lock, ArrowRight, ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Brand } from "@/components/brand"
import { createClient } from "@/lib/supabase/client"

function LoginFormContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const urlError = searchParams.get("error")
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [localError, setLocalError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setLocalError("")

    try {
      const { error } = await createClient().auth.signInWithPassword({ email, password })
      if (error) {
        setLocalError("Gagal masuk. Periksa email dan kata sandi, lalu coba lagi.")
        return
      }
      const requested = searchParams.get("redirectTo")
      const destination = requested && /^\/admin\/(dashboard|add-product|edit-product\/[\w-]+)$/.test(requested)
        ? requested : "/admin/dashboard"
      router.replace(destination)
      router.refresh()
    } catch {
      setLocalError("Layanan login belum tersedia. Coba lagi nanti.")
    } finally {
      setIsLoading(false)
    }
  }

  // Menampilkan error dari URL (middleware) atau error lokal (salah password)
  const displayError = localError || urlError

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {displayError && (
        <div role="alert" className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium flex items-center gap-2">
          <div className="size-1.5 rounded-full bg-red-500 shrink-0" />
          {displayError}
        </div>
      )}
      
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="login-email" className="text-sm font-semibold text-navy">Alamat email</label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input 
              id="login-email" autoComplete="username" type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@opsipintar.com" 
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all shadow-sm"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="login-password" className="text-sm font-semibold text-navy">Kata sandi</label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
            <input 
              id="login-password" autoComplete="current-password" type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••" 
              className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all shadow-sm"
            />
          </div>
        </div>
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="w-full mt-2 bg-navy hover:bg-navy/90 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70 shadow-md hover:shadow-lg"
      >
        {isLoading ? "Memproses..." : "Masuk"}
        {!isLoading && <ArrowRight className="size-4" />}
      </button>
    </form>
  )
}

export default function AdminLoginPage() {
  return (
    <main className="admin-login">
      <div className="admin-login-form">
        <Link href="/" className="brand-link"><Brand /></Link>
        <div className="admin-login-content">
          <h1>Masuk admin</h1>
          <p>Gunakan akun admin untuk mengelola katalog OpsiPintar.</p>
          <Suspense fallback={<p role="status">Memuat formulir…</p>}>
            <LoginFormContent />
          </Suspense>
          <Link className="admin-login-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Kembali ke katalog</Link>
        </div>
      </div>
      <div className="admin-login-visual">
        <Image src="/editorial/hero.webp" alt="" fill sizes="(max-width: 760px) 0px, 55vw" className="object-cover object-right" />
      </div>
    </main>
  )
}

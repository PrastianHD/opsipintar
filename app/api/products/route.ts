import { NextRequest, NextResponse } from "next/server"
import { getCatalog } from "@/lib/catalog"

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams
  const requestedPage = Number(params.get("page") ?? 1)
  const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 && requestedPage <= 100_000
    ? requestedPage
    : 1
  const { products, failed } = await getCatalog({
    page,
    search: (params.get("q") ?? "").trim().slice(0, 120),
    category: params.get("category") || "Semua",
  })
  if (failed) return NextResponse.json({ error: "Katalog belum bisa dimuat." }, { status: 503 })
  return NextResponse.json(products)
}

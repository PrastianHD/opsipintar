export function catalogHref(search = "", category = "Semua") {
  const params = new URLSearchParams()
  if (search) params.set("q", search)
  if (category !== "Semua") params.set("category", category)
  return params.size ? `/?${params}#katalog` : "/#katalog"
}

export function externalUrl(value: string | null) {
  if (!value) return null
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null
  } catch {
    return null
  }
}

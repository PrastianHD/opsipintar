export function productCode(number: number | null | undefined) {
  return number == null ? null : `OP-${String(number).padStart(3, "0")}`
}

export function parseProductNumber(search: string): number | null {
  const match = /^(?:OP-)?(\d+)$/i.exec(search.trim())
  if (!match) return null
  const number = Number(match[1])
  return Number.isInteger(number) && number > 0 && number <= 2147483647 ? number : null
}

export function productSearchFilter(search: string) {
  const literal = search.trim().replace(/([\\%_*])/g, "\\$1").replace(/"/g, '\\"')
  const number = parseProductNumber(search)
  return `title.ilike."%${literal}%",description.ilike."%${literal}%"${number === null ? "" : `,product_number.eq.${number}`}`
}

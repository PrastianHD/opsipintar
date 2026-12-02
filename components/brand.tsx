import Image from "next/image"

export function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <Image
      src={inverse ? "/brand/logo-inverse.svg" : "/brand/logo.svg"}
      alt="OpsiPintar"
      width={164}
      height={39}
      className="brand-logo"
      unoptimized
    />
  )
}

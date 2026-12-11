import Image from "next/image"
import { cn } from "@/lib/utils"

export function BrandLogo({
  className,
  variant = "dark",
  showTagline = false,
  preload = false,
}: {
  className?: string
  variant?: "dark" | "light"
  showTagline?: boolean
  preload?: boolean
}) {
  const wordColor = variant === "light" ? "text-white" : "text-navy"
  const subColor = variant === "light" ? "text-white/70" : "text-muted-foreground"

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span
        className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-md bg-navy ring-1 ring-gold/50"
      >
        <Image
          src="/images/imariva-logo.png"
          alt="IMARIVA Human Capital & Business Advisory logo"
          width={44}
          height={44}
          preload={preload}
          className="h-full w-full object-cover"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-serif text-xl font-bold tracking-[0.18em]", wordColor)}>IMARIVA</span>
        <span className={cn("mt-1 text-[0.6rem] font-medium uppercase tracking-[0.2em]", subColor)}>
          Human Capital &amp; Business Advisory
        </span>
        {showTagline && (
          <span className="mt-1 font-serif text-xs italic text-gold">Building People. Growing Businesses.</span>
        )}
      </span>
    </div>
  )
}

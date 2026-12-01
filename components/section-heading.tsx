import { cn } from "@/lib/utils"

export function SectionHeading({
  eyebrow,
  title,
  description,
  variant = "dark",
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  variant?: "dark" | "light"
  className?: string
}) {
  const titleColor = variant === "light" ? "text-white" : "text-navy"
  const descColor = variant === "light" ? "text-white/70" : "text-muted-foreground"

  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && (
        <div className="mb-3">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</span>
        </div>
      )}
      <h2 className={cn("text-balance font-serif text-3xl font-bold md:text-4xl", titleColor)}>{title}</h2>
      {description && <p className={cn("mt-4 text-pretty leading-relaxed", descColor)}>{description}</p>}
    </div>
  )
}

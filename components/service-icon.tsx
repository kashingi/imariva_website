import {
  BriefcaseBusiness,
  FileCheck,
  FileText,
  Gauge,
  Headset,
  HeartHandshake,
  Network,
  UserPlus,
  type LucideIcon,
} from "lucide-react"
import type { ServiceIconKey } from "@/lib/services-data"

const SERVICE_ICONS: Record<ServiceIconKey, LucideIcon> = {
  "file-check": FileCheck,
  "user-plus": UserPlus,
  gauge: Gauge,
  "heart-handshake": HeartHandshake,
  network: Network,
  "briefcase-business": BriefcaseBusiness,
  "file-text": FileText,
  headset: Headset,
}

export function ServiceIcon({ icon, className }: { icon: ServiceIconKey; className?: string }) {
  const Icon = SERVICE_ICONS[icon]
  return <Icon className={className} aria-hidden="true" />
}

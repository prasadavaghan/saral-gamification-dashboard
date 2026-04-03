import type { LucideProps } from "lucide-react"
import {
  BarChart3,
  CreditCard,
  FileText,
  Gift,
  Home,
  Settings,
} from "lucide-react"

const iconMap = {
  applications: FileText,
  gamification: Gift,
  home: Home,
  insights: BarChart3,
  payments: CreditCard,
  settings: Settings,
}

type NavigationIconProps = LucideProps & {
  name: keyof typeof iconMap
}

export function NavigationIcon({ name, ...props }: NavigationIconProps) {
  const Icon = iconMap[name]
  return <Icon {...props} />
}

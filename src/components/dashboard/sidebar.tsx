import { NavigationIcon } from "@/components/dashboard/navigation-icons"
import { cn } from "@/lib/utils"

type SidebarItem = {
  id: string
  label: string
  icon: "home" | "insights" | "gamification" | "applications" | "payments" | "settings"
}

type SidebarProps = {
  activeItemId: string
  items: SidebarItem[]
}

export function Sidebar({ activeItemId, items }: SidebarProps) {
  const mainItems = items.filter((item) => item.id !== "settings")
  const settingsItem = items.find((item) => item.id === "settings")

  return (
    <aside className="flex h-[832px] w-[188px] flex-col justify-between bg-[#fdeffd] px-4 py-4">
      <div>
        <div className="mb-8 flex items-center gap-[10px] px-[6px]">
          <div className="h-7 w-7 rounded-full bg-[radial-gradient(circle_at_32%_32%,#f8b7fb_0%,#d843df_45%,#7c167c_100%)]" />
          <div className="text-[16px] font-semibold leading-none text-[#241d2a]">
            Saral
          </div>
        </div>

        <nav className="space-y-[2px]">
          {mainItems.map((item) => {
            const isActive = item.id === activeItemId

            return (
              <button
                key={item.id}
                type="button"
                className={cn(
                  "flex h-7 w-full items-center gap-[9px] rounded-[8px] px-[11px] text-left transition-colors",
                  isActive ? "bg-white text-[#d135d3]" : "text-[#6e6474]",
                )}
              >
                <NavigationIcon
                  name={item.icon}
                  className={cn("h-[13px] w-[13px]", isActive ? "text-[#d135d3]" : "text-[#6e6474]")}
                  strokeWidth={1.8}
                />
                <span className="text-[11px] font-medium leading-none">{item.label}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {settingsItem ? (
        <button
          type="button"
          className="flex h-7 items-center gap-[9px] px-[11px] text-[#6e6474]"
        >
          <NavigationIcon name={settingsItem.icon} className="h-[13px] w-[13px]" strokeWidth={1.8} />
          <span className="text-[11px] font-medium leading-none">{settingsItem.label}</span>
        </button>
      ) : null}
    </aside>
  )
}

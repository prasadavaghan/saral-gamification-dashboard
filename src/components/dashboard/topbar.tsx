import { Bell, ChevronDown } from "lucide-react"

type TopbarProps = {
  notificationsCount: number
}

export function Topbar({ notificationsCount }: TopbarProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-[#f2f0f2] bg-white px-[34px] pr-[44px]">
      <h1 className="text-[14px] font-medium leading-none text-[#231f24]">Gamification</h1>

      <div className="flex items-center gap-[14px]">
        <button
          type="button"
          className="relative flex h-[18px] w-[18px] items-center justify-center text-[#45334d]"
        >
          <Bell className="h-[15px] w-[15px]" strokeWidth={1.8} />
          <span className="absolute -right-[4px] -top-[6px] flex h-[12px] min-w-[12px] items-center justify-center rounded-full bg-[#ff3b30] px-[3px] text-[8px] font-semibold leading-none text-white">
            {notificationsCount}
          </span>
        </button>

        <button type="button" className="flex items-center gap-[6px]">
          <div className="h-[24px] w-[24px] overflow-hidden rounded-full border border-[#f2f0f2]">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
          <ChevronDown className="h-[11px] w-[11px] text-[#8a7b90]" strokeWidth={2} />
        </button>
      </div>
    </header>
  )
}

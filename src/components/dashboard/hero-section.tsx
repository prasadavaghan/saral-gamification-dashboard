import { type MouseEvent } from "react"

type HeroSectionProps = {
  isEnabled: boolean
  onEnable: () => void
}

/**
 * HeroSection: The centerpiece for enabling gamification.
 * 
 * It showcases CSS grid/gradient backgrounds and a premium shadow system
 * to match high-fidelity designs while remaining performant.
 */
export function HeroSection({ isEnabled, onEnable }: HeroSectionProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    onEnable()
  }

  return (
    <section className="relative mx-auto flex h-[322px] w-[960px] flex-col items-center overflow-hidden rounded-[16px] border border-[rgba(227,227,227,0.68)] bg-white/70 pt-[42px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[16px] opacity-70"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(241, 217, 243, 0.8) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(241, 217, 243, 0.8) 1px, transparent 1px)
          `,
          backgroundPosition: "0 0",
          backgroundSize: "86px 89px",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[16px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,255,255,0.7) 0%, rgba(248,217,249,0.22) 18%, rgba(248,217,249,0.32) 46%, rgba(255,255,255,0.36) 65%, rgba(248,217,249,0.22) 100%)",
        }}
      />

      <div className="relative z-10 flex w-[354px] flex-col items-center gap-[24px]">
        <div className="flex min-h-[134px] flex-col items-center justify-start text-center">
          <h2 className="min-h-[72px] text-[28px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#70206f]">
            {isEnabled ? "Campaign Gamification Live" : "Gamify your Campaign"}
          </h2>
          <p className="mx-auto mt-[10px] max-w-[340px] text-[14px] leading-[1.45] text-[#777077]">
            {isEnabled
              ? "Reward rules are active and ambassadors can now work toward incentives and milestones."
              : "Enable gamification to start crafting your custom reward system."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className="h-[43px] w-[200px] rounded-[8px] bg-[linear-gradient(90deg,#cf31d2_0%,#b92fc9_100%)] text-[12px] font-semibold text-white shadow-[0_10px_20px_rgba(202,64,214,0.14)] transition hover:brightness-[1.03]"
        >
          {isEnabled ? "Gamification Enabled" : "Enable Gamification"}
        </button>
      </div>
    </section>
  )
}

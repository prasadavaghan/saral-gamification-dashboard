type FeatureCardProps = {
  description: string
  icon: string
  onClick?: () => void
  title: string
}

/**
 * FeatureCard: Interactive cards used to showcase gamification pillars.
 * 
 * Uses a data-URI encoded SVG path for consistent background wavy patterns 
 * and custom icons for a tailored visual identity.
 */
export function FeatureCard({ description, icon, onClick, title }: FeatureCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative h-[200px] w-[292px] overflow-hidden rounded-[10px] border border-[#f2dff4] bg-white text-center shadow-[0_6px_16px_rgba(187,119,194,0.06)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-[18px] h-[128px] opacity-55"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='292' height='128' viewBox='0 0 292 128' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M-52 110C10 52 82 46 146 56C200 65 239 87 316 93' stroke='%23F4DFF6'/%3E%3Cpath d='M-48 98C16 45 88 40 150 49C202 57 242 79 319 86' stroke='%23F4DFF6'/%3E%3Cpath d='M-43 86C23 37 95 33 155 42C206 50 246 72 323 79' stroke='%23F4DFF6'/%3E%3Cpath d='M-38 74C29 30 102 27 160 35C210 43 250 65 327 72' stroke='%23F4DFF6'/%3E%3Cpath d='M-32 62C37 23 109 20 166 28C216 35 256 57 332 65' stroke='%23F4DFF6'/%3E%3Cpath d='M-26 50C44 17 116 14 173 21C223 28 263 50 338 58' stroke='%23F4DFF6'/%3E%3C/svg%3E\")",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 128px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col items-center px-[18px] pb-[18px] pt-[18px] text-center">
        <div className="mb-[17px] flex h-[70px] w-[70px] items-center justify-center rounded-[13px] bg-[#fbcffb]">
          <img src={icon} alt="" className="h-[52px] w-[52px]" />
        </div>
        <h3 className="mb-[9px] text-[14px] font-medium leading-[1.2] tracking-[-0.02em] text-[#3c3540]">
          {title}
        </h3>
        <p className="max-w-[236px] text-[12px] leading-[1.48] text-[#76707a]">{description}</p>
      </div>
    </button>
  )
}

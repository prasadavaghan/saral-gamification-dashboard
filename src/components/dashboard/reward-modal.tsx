import { CalendarDays, Check, ChevronDown, ChevronUp, Pencil, X } from "lucide-react"

import { useAppDispatch, useAppSelector } from "@/app/hooks"
import {
  closeRewardModal,
  hideRewardSuccess,
  saveRewardEventSetup,
  saveRewardSetup,
  nextMonth,
  prevMonth,
  selectPostPeriod,
  selectRewardDate,
  selectRewardEvent,
  selectRewardOption,
  selectRewardTier,
  setPostCount,
  setRewardAmount,
  setSalesAmount,
  submitRewardModal,
  toggleDatePicker,
  toggleNestedRewardDropdown,
  toggleRewardDropdown,
  toggleTimeBoundReward,
} from "@/features/dashboard/dashboard-slice"

const calendarDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const postPeriods = ["14 days", "1 month", "2 months", "3 months", "1 year"]

function RewardSuccessToast() {
  const dispatch = useAppDispatch()
  const isVisible = useAppSelector((state) => state.dashboard.rewardModal.isSuccessVisible)

  if (!isVisible) return null

  return (
    <div className="fixed left-1/2 top-10 z-[100]">
      <button
        type="button"
        onClick={() => dispatch(hideRewardSuccess())}
        className="flex items-center gap-2 rounded-[12px] bg-[#2f2f33] px-3 py-2 text-[11px] text-white shadow-[0_8px_18px_rgba(0,0,0,0.24)]"
      >
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#31d17d]">
          <Check className="h-3 w-3 text-white" strokeWidth={3} />
        </span>
        Reward Created!
      </button>
    </div>
  )
}

function DropdownButton({
  disabled = false,
  isOpen,
  onClick,
  placeholder,
  value,
  className = "",
}: {
  disabled?: boolean
  isOpen: boolean
  onClick: () => void
  placeholder: string
  value: string | null
  className?: string
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`flex h-10 w-full items-center justify-between rounded-[10px] border px-3 text-left text-[13px] transition-all ${
        disabled
          ? "cursor-not-allowed border-[#ece8ef] bg-[#faf9fb] text-[#b8b4bc]"
          : isOpen
            ? "border-[#d234da] ring-2 ring-[#d234da]/10"
            : "border-[#e3dfe8] hover:border-[#d234da]/50"
      } ${className}`}
    >
      <span className={value ? "text-[#3d3740]" : "text-[#b8b4bc]"}>{value ?? placeholder}</span>
      {isOpen ? (
        <ChevronUp className="h-4 w-4 text-[#78727d]" />
      ) : (
        <ChevronDown className="h-4 w-4 text-[#78727d]" />
      )}
    </button>
  )
}

/**
 * RewardModal: A multi-step, state-driven configuration system for reward triggers.
 * 
 * Key Features:
 * - Conditional Input Branching: Renders specific inputs based on event or reward type.
 * - Custom Overlays: Dropdowns and date pickers use robust relative/absolute 
 *   stacking to ensure perfect layering and no layout-shift.
 * - Validation-First Flow: Uses intermediate 'Save' states for specific trigger and 
 *   reward configurations to ensure data integrity before submission.
 */
export function RewardModal() {
  const dispatch = useAppDispatch()
  const modal = useAppSelector((state) => state.dashboard.rewardModal)

  if (!modal.isOpen && !modal.isSuccessVisible) return null

  const selectedEvent = modal.eventOptions.find((option) => option.id === modal.selectedEventId)
  const selectedReward = modal.rewardOptions.find((option) => option.id === modal.selectedRewardId)
  const selectedTier = modal.tierOptions.find((option) => option.id === modal.selectedTierId)

  const eventLabel =
    modal.selectedEventId === "sales" && modal.isEventConfigured
      ? `Cross $${modal.salesAmount.trim() || "X"} in sales`
      : modal.selectedEventId === "posts" && modal.isEventConfigured
        ? modal.postPeriod
          ? `Posts ${modal.postCount || "X"} times every ${modal.postPeriod.toLowerCase()}`
          : "Posts X times every Y period"
        : selectedEvent?.label ?? null

  const rewardLabel =
    modal.selectedRewardId === "flat-bonus" && modal.isRewardConfigured
      ? `Flat $${modal.rewardAmount.trim() || "100"} Bonus`
      : modal.selectedRewardId === "commission-tier" && modal.isRewardConfigured
        ? "Upgrade Commission Tier"
        : selectedReward?.label ?? null

  const needsEventSetup =
    (modal.selectedEventId === "sales" || modal.selectedEventId === "posts") && !modal.isEventConfigured
  const needsRewardSetup =
    (modal.selectedRewardId === "flat-bonus" || modal.selectedRewardId === "commission-tier") && !modal.isRewardConfigured

  const showEventOverlay = modal.activeDropdown === "event"
  const showRewardOverlay = modal.activeDropdown === "reward"
  const showPostPeriodOverlay = modal.activeNestedDropdown === "post-period"
  const showTierOverlay = modal.activeNestedDropdown === "tier"
  const shouldShowMainFooter = !showEventOverlay && !showRewardOverlay
  const rewardSectionDisabled = !modal.selectedEventId || !modal.isEventConfigured

  return (
    <>
      <RewardSuccessToast />
      {modal.isOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-white/30 backdrop-blur-[6px]">
          <div className="relative w-[360px] sm:w-[400px] rounded-[18px] bg-white px-6 pb-6 pt-6 shadow-[0_32px_64px_rgba(22,10,40,0.22)]">
            <button
              type="button"
              onClick={() => dispatch(closeRewardModal())}
              className="absolute right-6 top-6 text-[#6d6670] hover:text-[#302b33] transition-colors"
            >
              <X className="h-5 w-5" strokeWidth={2} />
            </button>

            <h2 className="mb-6 text-[20px] font-semibold text-[#302b33] tracking-tight">Create your reward system</h2>

            <div className="relative mt-2">
              {/* Event Section */}
              <div className="relative z-40">
                <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.08em] text-[#6b6570]">
                  Reward event <span className="text-[#fb5b56]">*</span>
                </label>
                <div className="relative">
                  <DropdownButton
                    isOpen={showEventOverlay}
                    onClick={() => dispatch(toggleRewardDropdown("event"))}
                    placeholder="Select an event"
                    value={eventLabel}
                  />

                  {showEventOverlay ? (
                    <div className="absolute inset-x-0 top-full z-50 mt-1 w-full overflow-hidden rounded-[16px] border border-[#e7e1eb] bg-white pt-2 shadow-[0_24px_48px_rgba(38,28,44,0.18)]">
                      <div className="max-h-[320px] overflow-y-auto">
                        {modal.eventOptions.map((option) => (
                          <div key={option.id}>
                            <button
                              type="button"
                              onClick={() => dispatch(selectRewardEvent(option.id))}
                              className={`flex w-full items-center justify-between px-4 py-[14px] text-left text-[13px] transition-colors ${
                                option.id === modal.selectedEventId
                                  ? "bg-[#ffeefb] text-[#d234da] font-medium"
                                  : "text-[#403944] hover:bg-[#faf9fb]"
                              }`}
                            >
                              <span>{option.label}</span>
                              {option.id === modal.selectedEventId ? (
                                <Check className="h-4 w-4 text-[#d234da]" strokeWidth={2.5} />
                              ) : null}
                            </button>

                            {option.id === "sales" && modal.selectedEventId === "sales" && !modal.isEventConfigured ? (
                              <div className="bg-[#ffeefb] px-4 pb-4 pt-0">
                                <div className="flex h-10 items-center overflow-hidden rounded-[8px] border border-[#d234da] bg-white transition-all focus-within:ring-2 focus-within:ring-[#d234da]/10">
                                  <span className="flex h-full w-9 items-center justify-center border-r border-[#efd7f5] text-[13px] text-[#756f79]">
                                    $
                                  </span>
                                  <input
                                    value={modal.salesAmount}
                                    onChange={(event) => dispatch(setSalesAmount(event.target.value))}
                                    placeholder="e.g. 100"
                                    className="h-full flex-1 border-0 px-3 text-[13px] text-[#403944] outline-none placeholder:text-[#c7c0ca]"
                                    autoFocus
                                  />
                                </div>
                              </div>
                            ) : null}

                            {option.id === "posts" && modal.selectedEventId === "posts" && !modal.isEventConfigured ? (
                              <div className="bg-[#ffeefb] px-4 pb-4 pt-0">
                                <div className="flex gap-2">
                                  <input
                                    value={modal.postCount}
                                    onChange={(event) => dispatch(setPostCount(event.target.value))}
                                    className="h-10 w-[64px] rounded-[8px] border border-[#d234da] bg-white px-3 text-[13px] text-[#403944] outline-none focus:ring-2 focus:ring-[#d234da]/10"
                                    placeholder="4"
                                  />
                                  <div className="relative flex-1">
                                    <DropdownButton
                                      isOpen={showPostPeriodOverlay}
                                      onClick={() => dispatch(toggleNestedRewardDropdown("post-period"))}
                                      placeholder="Select duration"
                                      value={modal.postPeriod}
                                      className="bg-white"
                                    />
                                    {showPostPeriodOverlay ? (
                                      <div className="absolute inset-x-0 top-full z-50 mt-1 w-full overflow-hidden rounded-[12px] border border-[#e7e1eb] bg-white py-1 shadow-[0_12px_24px_rgba(0,0,0,0.12)]">
                                        {postPeriods.map((period) => (
                                          <button
                                            key={period}
                                            type="button"
                                            onClick={() => dispatch(selectPostPeriod(period))}
                                            className="block w-full px-3 py-[10px] text-left text-[13px] text-[#403944] hover:bg-[#faf9fb]"
                                          >
                                            {period}
                                          </button>
                                        ))}
                                      </div>
                                    ) : null}
                                  </div>
                                </div>
                              </div>
                            ) : null}
                          </div>
                        ))}
                      </div>

                      {needsEventSetup ? (
                        <div className="flex gap-3 border-t border-[#f3eef6] px-4 py-4 bg-white">
                          <button
                            type="button"
                            onClick={() => dispatch(toggleRewardDropdown("event"))}
                            className="h-10 flex-1 rounded-[10px] border border-[#e3dfe8] text-[13px] font-medium text-[#403944] hover:bg-[#faf9fb] transition-colors"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => dispatch(saveRewardEventSetup())}
                            className="h-10 flex-1 rounded-[10px] bg-[linear-gradient(90deg,#ea8cf1_0%,#cb58df_100%)] text-[13px] font-medium text-white shadow-[0_4px_12px_rgba(210,52,218,0.24)] hover:brightness-[1.05] transition-all active:scale-[0.98]"
                          >
                            Save
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Reward Section */}
              <div className="mt-4 space-y-4">
                <div className="relative z-30">
                  <label className="mb-2 block text-[11px] font-medium uppercase tracking-[0.08em] text-[#6b6570]">
                    Reward with <span className="text-[#fb5b56]">*</span>
                  </label>
                  <div className="relative">
                    <DropdownButton
                      disabled={rewardSectionDisabled}
                      isOpen={showRewardOverlay}
                      onClick={() => {
                        if (rewardSectionDisabled) return
                        dispatch(toggleRewardDropdown("reward"))
                      }}
                      placeholder="Select a reward"
                      value={rewardLabel}
                    />

                    {showRewardOverlay ? (
                      <div className="absolute inset-x-0 top-full z-50 mt-1 w-full overflow-hidden rounded-[16px] border border-[#e7e1eb] bg-white pt-2 shadow-[0_24px_48px_rgba(38,28,44,0.18)]">
                        <div className="max-h-[320px] overflow-y-auto">
                          {modal.rewardOptions.map((option) => {
                            const isDisabled = option.id === "commission-tier" && modal.selectedEventId === "onboarded"
                            return (
                              <div key={option.id}>
                                <button
                                  type="button"
                                  disabled={isDisabled}
                                  onClick={() => dispatch(selectRewardOption(option.id))}
                                  className={`flex w-full items-center justify-between px-4 py-[12px] text-left text-[13px] transition-colors ${
                                    isDisabled
                                      ? "cursor-not-allowed opacity-50 grayscale"
                                      : option.id === modal.selectedRewardId
                                        ? "bg-[#ffeefb] text-[#d234da] font-medium"
                                        : "text-[#403944] hover:bg-[#faf9fb]"
                                  }`}
                                >
                                  <span>{option.label}</span>
                                  {option.id === modal.selectedRewardId ? (
                                    <Check className="h-4 w-4 text-[#d234da]" strokeWidth={2.5} />
                                  ) : null}
                                </button>

                              {option.id === "flat-bonus" && modal.selectedRewardId === "flat-bonus" && !modal.isRewardConfigured ? (
                                <div className="bg-[#ffeefb] px-4 pb-4 pt-0">
                                  <div className="flex h-10 items-center overflow-hidden rounded-[8px] border border-[#d234da] bg-white transition-all focus-within:ring-2 focus-within:ring-[#d234da]/10">
                                    <span className="flex h-full w-9 items-center justify-center border-r border-[#efd7f5] text-[13px] text-[#756f79]">
                                      $
                                    </span>
                                    <input
                                      value={modal.rewardAmount}
                                      onChange={(event) => dispatch(setRewardAmount(event.target.value))}
                                      placeholder="100"
                                      className="h-full flex-1 border-0 px-3 text-[13px] text-[#403944] outline-none placeholder:text-[#c7c0ca]"
                                      autoFocus
                                    />
                                  </div>
                                </div>
                              ) : null}

                              {option.id === "commission-tier" && modal.selectedRewardId === "commission-tier" && !modal.isRewardConfigured ? (
                                <div className="bg-[#ffeefb] px-4 pb-4 pt-0">
                                  <label className="mb-2 block text-[11px] text-[#7f7782]">Upgrade to</label>
                                  <div className="relative">
                                    <DropdownButton
                                      isOpen={showTierOverlay}
                                      onClick={() => dispatch(toggleNestedRewardDropdown("tier"))}
                                      placeholder="Select a tier"
                                      value={selectedTier?.label ?? null}
                                      className="bg-white"
                                    />

                                    {showTierOverlay ? (
                                      <div className="absolute inset-x-0 top-full z-50 mt-1 w-full overflow-hidden rounded-[12px] border border-[#e7e1eb] bg-white py-1 shadow-[0_12px_24px_rgba(38,28,44,0.14)]">
                                        {modal.tierOptions.map((opt) => (
                                          <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => dispatch(selectRewardTier(opt.id))}
                                            className="block w-full px-3 py-[10px] text-left text-[13px] text-[#403944] hover:bg-[#faf9fb]"
                                          >
                                            {opt.label}
                                          </button>
                                        ))}
                                      </div>
                                    ) : null}
                                  </div>
                                </div>
                              ) : null}
                            </div>
                          )})}
                        </div>

                        {needsRewardSetup ? (
                          <div className="flex gap-3 border-t border-[#f3eef6] px-4 py-4 bg-white">
                            <button
                              type="button"
                              onClick={() => dispatch(toggleRewardDropdown("reward"))}
                              className="h-10 flex-1 rounded-[10px] border border-[#e3dfe8] text-[13px] font-medium text-[#403944] hover:bg-[#faf9fb] transition-colors"
                            >
                              Cancel
                            </button>
                            <button
                              type="button"
                              onClick={() => dispatch(saveRewardSetup())}
                              className="h-10 flex-1 rounded-[10px] bg-[linear-gradient(90deg,#ea8cf1_0%,#cb58df_100%)] text-[13px] font-medium text-white shadow-[0_4px_12px_rgba(210,52,218,0.24)] hover:brightness-[1.05] transition-all active:scale-[0.98]"
                            >
                              Save
                            </button>
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>

                {selectedTier && modal.isRewardConfigured ? (
                  <div className="-mt-1 flex items-center justify-between text-[11px] text-[#a33cb2]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d234da]" />
                      Upgrade to: {selectedTier.label}
                    </span>
                    <button type="button" onClick={() => dispatch(toggleRewardDropdown("reward"))} className="hover:text-[#d234da] transition-colors">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : null}

                {/* Time Bound Section */}
                <div className="pt-1">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-[13px] font-medium text-[#363039]">Make the reward time bound</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (rewardSectionDisabled) return
                        dispatch(toggleTimeBoundReward())
                      }}
                      disabled={rewardSectionDisabled}
                      className={`relative h-4.5 w-7.5 rounded-full transition-colors ${modal.isTimeBound ? "bg-[#d234da]" : "bg-[#d9d6dc]"} ${rewardSectionDisabled ? "cursor-not-allowed opacity-50" : ""}`}
                    >
                      <span
                        className={`absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white transition-all ${
                          modal.isTimeBound ? "left-[14px]" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#78717d]">
                    Choose an end date to stop this reward automatically.
                  </p>
                </div>

                {modal.selectedEventId && modal.isEventConfigured && modal.isTimeBound ? (
                  <div className="relative z-20">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => dispatch(toggleDatePicker())}
                        className={`flex h-10 w-full items-center gap-2 rounded-[10px] border px-3 text-left text-[13px] transition-all ${
                          modal.isDatePickerOpen ? "border-[#d234da] ring-2 ring-[#d234da]/10" : "border-[#e3dfe8]"
                        }`}
                      >
                        <CalendarDays className="h-4 w-4 text-[#6d6670]" />
                        <span className={modal.selectedDate ? "text-[#3d3740] font-medium" : "text-[#b8b4bc]"}>
                          {modal.selectedDate ?? "Select End Date"}
                        </span>
                      </button>

                      {modal.isDatePickerOpen ? (
                        <div className="absolute right-0 top-full z-[70] mt-1 w-[210px] rounded-[10px] border border-[#ebe3ef] bg-white p-3 shadow-[0_18px_36px_rgba(38,28,44,0.14)]">
                          <div className="mb-3 flex items-center justify-between text-[11px] text-[#6f6972] font-semibold">
                            <button 
                              type="button" 
                              className="p-1 hover:bg-gray-100 rounded-full transition-colors" 
                              onClick={(e) => { e.stopPropagation(); dispatch(prevMonth()); }}
                            >
                              <ChevronUp className="h-3 w-3 -rotate-90" />
                            </button>
                            <span>
                              {["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][modal.calendarMonth]} {modal.calendarYear}
                            </span>
                            <button 
                              type="button" 
                              className="p-1 hover:bg-gray-100 rounded-full transition-colors" 
                              onClick={(e) => { e.stopPropagation(); dispatch(nextMonth()); }}
                            >
                              <ChevronUp className="h-3 w-3 rotate-90" />
                            </button>
                          </div>
                          <div className="mb-2 grid grid-cols-7 text-center text-[10px] text-[#8b838d] font-bold">
                            {calendarDays.map((day) => (
                              <span key={day}>{day}</span>
                            ))}
                          </div>
                          <div className="grid grid-cols-7 gap-y-1 text-center text-[11px]">
                            {Array.from({ length: new Date(modal.calendarYear, modal.calendarMonth + 1, 0).getDate() }, (_, i) => {
                              const day = i + 1
                              const today = new Date()
                              const isPast = new Date(modal.calendarYear, modal.calendarMonth, day) <= new Date(today.getFullYear(), today.getMonth(), today.getDate())
                              const monthName = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][modal.calendarMonth]
                              const dateString = `${day} ${monthName}, ${modal.calendarYear}`
                              const isSelected = modal.selectedDate === dateString

                              return (
                                <button
                                  key={day}
                                  type="button"
                                  disabled={isPast}
                                  onClick={() => dispatch(selectRewardDate(dateString))}
                                  className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                                    isSelected 
                                      ? "bg-[#d234da] text-white font-bold" 
                                      : isPast 
                                        ? "text-[#cecad0] cursor-not-allowed opacity-40" 
                                        : "text-[#504955] hover:bg-[#faf9fb]"
                                  }`}
                                >
                                  {day}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {/* Footer Section */}
                {shouldShowMainFooter ? (
                  <div className="relative flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => dispatch(closeRewardModal())}
                      className="h-10 flex-1 rounded-[10px] border border-[#e3dfe8] text-[13px] font-medium text-[#403944] hover:bg-[#faf9fb] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatch(submitRewardModal())}
                      className="h-10 flex-1 rounded-[10px] bg-[linear-gradient(90deg,#ea8cf1_0%,#cb58df_100%)] text-[13px] font-medium text-white shadow-[0_4px_12px_rgba(210,52,218,0.24)] hover:brightness-[1.05] transition-all active:scale-[0.98]"
                    >
                      Create Reward
                    </button>

                    {modal.tooltipMessage ? (
                      <div className="absolute -bottom-10 right-0 z-50 whitespace-nowrap rounded-[4px] bg-[#2f2f33] px-3 py-[6px] text-[11px] leading-tight text-white shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                        {modal.tooltipMessage}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

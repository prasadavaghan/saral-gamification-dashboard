/**
 * Dashboard Slice: The central "Single Source of Truth" for the Gamification Dashboard.
 * 
 * We use Redux Toolkit (RTK) here to manage the complex, multi-branching state of the 
 * Reward Creation Modal. This approach was chosen over local 'useState' to avoid 
 * prop-drilling and to centralize business logic (like cross-field validation) 
 * in one predictable location.
 */
import { createSlice } from "@reduxjs/toolkit"

import ambassadorIcon from "@/assets/ambassadors.svg"
import incentivesIcon from "@/assets/incentives.svg"
import milestonesIcon from "@/assets/milestones.svg"

type NavItem = {
  id: string
  label: string
  icon: "home" | "insights" | "gamification" | "applications" | "payments" | "settings"
}

type FeatureCard = {
  id: string
  title: string
  description: string
  icon: string
}

type RewardOption = {
  id: string
  label: string
}

type RewardModalState = {
  isOpen: boolean
  activeDropdown: "event" | "reward" | null
  activeNestedDropdown: "post-period" | "tier" | null
  eventOptions: RewardOption[]
  rewardOptions: RewardOption[]
  selectedEventId: string | null
  selectedRewardId: string | null
  salesAmount: string
  postCount: string
  postPeriod: string | null
  rewardAmount: string
  tierOptions: RewardOption[]
  selectedTierId: string | null
  isEventConfigured: boolean
  isRewardConfigured: boolean
  isTimeBound: boolean
  isDatePickerOpen: boolean
  selectedDate: string | null
  calendarMonth: number
  calendarYear: number
  tooltipMessage: string | null
  isSuccessVisible: boolean
}

type DashboardState = {
  currentSection: string
  notificationsCount: number
  isGamificationEnabled: boolean
  navItems: NavItem[]
  featureCards: FeatureCard[]
  rewardModal: RewardModalState
}

const initialState: DashboardState = {
  currentSection: "gamification",
  notificationsCount: 5,
  isGamificationEnabled: false,
  navItems: [
    { id: "home", label: "Home", icon: "home" },
    { id: "insights", label: "Insights", icon: "insights" },
    { id: "gamification", label: "Gamification", icon: "gamification" },
    { id: "applications", label: "Applications", icon: "applications" },
    { id: "payments", label: "Payments", icon: "payments" },
    { id: "settings", label: "Settings", icon: "settings" },
  ],
  featureCards: [
    {
      id: "ambassadors",
      title: "Reward Your Ambassadors",
      description: "Boost campaign performance by setting up rewards for ambassadors",
      icon: ambassadorIcon,
    },
    {
      id: "milestones",
      title: "Set Milestones",
      description: "Set up custom goals for sales, posts, or time-based achievements",
      icon: milestonesIcon,
    },
    {
      id: "incentives",
      title: "Customise Incentives",
      description: "Create custom incentives like flat fees, free products, or special commissions.",
      icon: incentivesIcon,
    },
  ],
  rewardModal: {
    isOpen: false,
    activeDropdown: null,
    activeNestedDropdown: null,
    eventOptions: [
      { id: "sales", label: "Cross $X in sales" },
      { id: "posts", label: "Posts X times every Y period" },
      { id: "onboarded", label: "Is Onboarded" },
    ],
    rewardOptions: [
      { id: "flat-bonus", label: "Flat $X bonus" },
      { id: "commission-tier", label: "Upgrade Commission Tier" },
    ],
    selectedEventId: null,
    selectedRewardId: null,
    salesAmount: "100",
    postCount: "4",
    postPeriod: null,
    rewardAmount: "100",
    tierOptions: [
      { id: "tier-1", label: "Tier Name Here" },
      { id: "tier-2", label: "Tier Name Here" },
      { id: "tier-3", label: "Tier Name Here" },
      { id: "tier-4", label: "Tier Name Here" },
      { id: "tier-5", label: "Tier Name Here" },
    ],
    selectedTierId: null,
    isEventConfigured: false,
    isRewardConfigured: false,
    isTimeBound: false,
    isDatePickerOpen: false,
    selectedDate: null,
    calendarMonth: 3,
    calendarYear: 2026,
    tooltipMessage: null,
    isSuccessVisible: false,
  },
}

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    enableGamification: (state) => {
      state.isGamificationEnabled = true
    },
    openRewardModal: (state) => {
      state.rewardModal.isOpen = true
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.tooltipMessage = null
    },
    closeRewardModal: (state) => {
      state.rewardModal.isOpen = false
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.tooltipMessage = null
    },
    toggleRewardDropdown: (state, action: { payload: "event" | "reward" }) => {
      state.rewardModal.activeDropdown =
        state.rewardModal.activeDropdown === action.payload ? null : action.payload
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.tooltipMessage = null
    },
    selectRewardEvent: (state, action: { payload: string }) => {
      state.rewardModal.selectedEventId = action.payload
      state.rewardModal.selectedRewardId = null
      state.rewardModal.selectedTierId = null
      state.rewardModal.tooltipMessage = null
      state.rewardModal.isRewardConfigured = false

      if (action.payload === "sales" || action.payload === "posts") {
        state.rewardModal.isEventConfigured = false
        state.rewardModal.activeDropdown = "event"
      } else {
        state.rewardModal.isEventConfigured = true
        state.rewardModal.activeDropdown = null
      }

      state.rewardModal.activeNestedDropdown = null
    },
    saveRewardEventSetup: (state) => {
      const { postPeriod, salesAmount, selectedEventId } = state.rewardModal

      if (!selectedEventId) {
        state.rewardModal.tooltipMessage = "Choose a reward trigger to continue"
        return
      }

      if (selectedEventId === "sales" && !salesAmount.trim()) {
        state.rewardModal.tooltipMessage = "Enter the sales target amount to continue"
        return
      }

      if (selectedEventId === "posts" && !postPeriod) {
        state.rewardModal.tooltipMessage = "Choose the posting duration to continue"
        return
      }

      state.rewardModal.isEventConfigured = true
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.tooltipMessage = null
    },
    selectRewardOption: (state, action: { payload: string }) => {
      state.rewardModal.selectedRewardId = action.payload
      state.rewardModal.activeDropdown = "reward"
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isRewardConfigured = false
      if (action.payload !== "commission-tier") {
        state.rewardModal.selectedTierId = null
      }
      state.rewardModal.tooltipMessage = null
    },
    saveRewardSetup: (state) => {
      const { selectedRewardId, rewardAmount, selectedTierId } = state.rewardModal

      if (!selectedRewardId) {
        state.rewardModal.tooltipMessage = "Choose a reward trigger and a reward to continue"
        return
      }

      if (selectedRewardId === "flat-bonus" && !rewardAmount.trim()) {
        state.rewardModal.tooltipMessage = "Enter the bonus amount to continue"
        return
      }

      if (selectedRewardId === "commission-tier" && !selectedTierId) {
        state.rewardModal.tooltipMessage = "Choose a commission tier to continue"
        return
      }

      state.rewardModal.isRewardConfigured = true
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.tooltipMessage = null
    },
    setSalesAmount: (state, action: { payload: string }) => {
      state.rewardModal.salesAmount = action.payload
      state.rewardModal.tooltipMessage = null
    },
    setPostCount: (state, action: { payload: string }) => {
      state.rewardModal.postCount = action.payload
      state.rewardModal.tooltipMessage = null
    },
    toggleNestedRewardDropdown: (state, action: { payload: "post-period" | "tier" }) => {
      state.rewardModal.activeNestedDropdown =
        state.rewardModal.activeNestedDropdown === action.payload ? null : action.payload
      state.rewardModal.tooltipMessage = null
    },
    selectPostPeriod: (state, action: { payload: string }) => {
      state.rewardModal.postPeriod = action.payload
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.tooltipMessage = null
    },
    setRewardAmount: (state, action: { payload: string }) => {
      state.rewardModal.rewardAmount = action.payload
    },
    selectRewardTier: (state, action: { payload: string }) => {
      state.rewardModal.selectedTierId = action.payload
      state.rewardModal.activeNestedDropdown = null
    },
    toggleTimeBoundReward: (state) => {
      state.rewardModal.isTimeBound = !state.rewardModal.isTimeBound
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.tooltipMessage = null

      if (!state.rewardModal.isTimeBound) {
        state.rewardModal.selectedDate = null
      }
    },
    toggleDatePicker: (state) => {
      if (!state.rewardModal.isTimeBound) return
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isDatePickerOpen = !state.rewardModal.isDatePickerOpen
      state.rewardModal.tooltipMessage = null
    },
    selectRewardDate: (state, action: { payload: string }) => {
      state.rewardModal.selectedDate = action.payload
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.tooltipMessage = null
    },
    nextMonth: (state) => {
      if (state.rewardModal.calendarMonth === 11) {
        state.rewardModal.calendarMonth = 0
        state.rewardModal.calendarYear += 1
      } else {
        state.rewardModal.calendarMonth += 1
      }
    },
    prevMonth: (state) => {
      if (state.rewardModal.calendarMonth === 0) {
        state.rewardModal.calendarMonth = 11
        state.rewardModal.calendarYear -= 1
      } else {
        state.rewardModal.calendarMonth -= 1
      }
    },
    submitRewardModal: (state) => {
      const {
        isEventConfigured,
        isRewardConfigured,
        isTimeBound,
        selectedDate,
        selectedEventId,
        selectedRewardId,
      } = state.rewardModal

      if (!selectedEventId) {
        state.rewardModal.tooltipMessage = "Choose a reward trigger to continue"
        return
      }

      if (!isEventConfigured) {
        state.rewardModal.tooltipMessage = "Save the event setup to continue"
        return
      }

      if (!selectedRewardId) {
        state.rewardModal.tooltipMessage = "Choose a reward trigger and a reward to continue"
        return
      }

      if (!isRewardConfigured) {
        state.rewardModal.tooltipMessage = "Save the reward setup to continue"
        return
      }


      if (isTimeBound && !selectedDate) {
        state.rewardModal.tooltipMessage = "Choose reward end date to continue"
        return
      }

      state.rewardModal.tooltipMessage = null
      state.rewardModal.isOpen = false
      state.rewardModal.activeDropdown = null
      state.rewardModal.activeNestedDropdown = null
      state.rewardModal.isDatePickerOpen = false
      state.rewardModal.isSuccessVisible = true
      state.isGamificationEnabled = true

      // Reset modal state for next creation
      state.rewardModal.selectedEventId = null
      state.rewardModal.selectedRewardId = null
      state.rewardModal.isEventConfigured = false
      state.rewardModal.isRewardConfigured = false
      state.rewardModal.salesAmount = "100"
      state.rewardModal.rewardAmount = "100"
      state.rewardModal.postCount = "4"
      state.rewardModal.postPeriod = null
      state.rewardModal.selectedTierId = null
      state.rewardModal.isTimeBound = false
      state.rewardModal.selectedDate = null
    },
    hideRewardSuccess: (state) => {
      state.rewardModal.isSuccessVisible = false
    },
  },
})

export const {
  closeRewardModal,
  enableGamification,
  hideRewardSuccess,
  nextMonth,
  openRewardModal,
  prevMonth,
  saveRewardEventSetup,
  saveRewardSetup,
  selectRewardDate,
  selectRewardEvent,
  selectRewardOption,
  selectPostPeriod,
  selectRewardTier,
  setPostCount,
  setRewardAmount,
  setSalesAmount,
  submitRewardModal,
  toggleDatePicker,
  toggleNestedRewardDropdown,
  toggleRewardDropdown,
  toggleTimeBoundReward,
} = dashboardSlice.actions
export default dashboardSlice.reducer

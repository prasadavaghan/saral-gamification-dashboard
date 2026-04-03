import { useAppDispatch, useAppSelector } from "@/app/hooks"
import { FeatureCard } from "@/components/dashboard/feature-card"
import { HeroSection } from "@/components/dashboard/hero-section"
import { RewardModal } from "@/components/dashboard/reward-modal"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Topbar } from "@/components/dashboard/topbar"
import { openRewardModal } from "@/features/dashboard/dashboard-slice"

/**
 * GamificationDashboardPage: The primary shell of the Saral Gamification system.
 * 
 * It acts as a layout-coordinator, distributing global state from the Redux slice
 * to specialized components (Sidebar, Topbar, HeroSection, etc.) for a clean 
 * and predictable composition.
 */
export function GamificationDashboardPage() {
  const dispatch = useAppDispatch()
  const { currentSection, featureCards, isGamificationEnabled, navItems, notificationsCount } =
    useAppSelector((state) => state.dashboard)

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#fbecfe_0%,#f7ebfb_100%)] p-4">
      <div className="relative mx-auto flex h-[832px] w-[1440px] overflow-hidden bg-white">
        <Sidebar activeItemId={currentSection} items={navItems} />

        <div className="flex h-[832px] flex-1 flex-col bg-white">
          <Topbar notificationsCount={notificationsCount} />

          <section className="relative mx-auto h-[768px] w-[1252px] pt-[45px]">
            <HeroSection
              isEnabled={isGamificationEnabled}
              onEnable={() => dispatch(openRewardModal())}
            />

            <div className="absolute left-[164px] top-[314px] flex h-[200px] w-[924px] gap-6">
              {featureCards.map((card) => (
                <FeatureCard
                  key={card.id}
                  description={card.description}
                  icon={card.icon}
                  title={card.title}
                />
              ))}
            </div>
          </section>
          <RewardModal />
        </div>
      </div>
    </main>
  )
}

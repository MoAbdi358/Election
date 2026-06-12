import { VoteCounter } from '../components/dashboard/VoteCounter'
import { HeroDuel } from '../components/dashboard/HeroDuel'
import { StateGrid } from '../components/dashboard/StateGrid'
import { LiveBarChart } from '../components/dashboard/LiveBarChart'
import { AppLayout } from '../components/layout/AppLayout'
import { useVoteSimulator } from '../hooks/useVoteSimulator'

export function DashboardPage() {
  useVoteSimulator(true)

  return (
    <AppLayout>
      <span
        className="material-symbols-outlined watermark-star filled-icon"
        style={{ top: '5%', right: '10%', fontSize: '400px' }}
      >
        star
      </span>
      <span
        className="material-symbols-outlined watermark-star filled-icon"
        style={{ bottom: '10%', left: '5%', fontSize: '250px' }}
      >
        star
      </span>

      <main className="flex-1 mt-20 mb-24 md:mb-0 p-container-margin md:p-section-gap max-w-7xl mx-auto w-full flex flex-col gap-section-gap pb-12 md:pb-section-gap relative z-10">
        <VoteCounter />
        <HeroDuel />
        <LiveBarChart />
        <StateGrid />
      </main>
    </AppLayout>
  )
}

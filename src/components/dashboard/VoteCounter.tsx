import { useElectionStore } from '../../store/electionStore'
import { useCountUp } from '../../hooks/useCountUp'
import { LiveBadge } from '../layout/LiveBadge'

export function VoteCounter() {
  const totalVotes = useElectionStore((s) => s.totalVotes)
  const display = useCountUp(totalVotes)

  return (
    <section className="flex flex-col items-center text-center animate-fade-up">
      <LiveBadge variant="blue" label="Live Updates" />
      <h2 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-[0.2em] mb-2 mt-6">
        Wadarta Codadka
      </h2>
      <div className="font-counter-xl text-counter-xl text-on-surface glow-blue bg-clip-text text-transparent bg-gradient-to-b from-white to-inverse-surface filter drop-shadow-lg tabular-nums">
        {display.toLocaleString()}
      </div>
    </section>
  )
}

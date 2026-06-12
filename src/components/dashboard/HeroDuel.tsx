import {
  getCandidatePercentage,
  getLeadingCandidate,
  useElectionStore,
} from '../../store/electionStore'
import { useCountUp, useCountUpDecimal } from '../../hooks/useCountUp'

export function HeroDuel() {
  const candidates = useElectionStore((s) => s.candidates)
  const totalVotes = useElectionStore((s) => s.totalVotes)

  const sorted = [...candidates].sort((a, b) => b.votes - a.votes)
  const leader = getLeadingCandidate(candidates)
  const challenger = sorted.find((c) => c.id !== leader.id) ?? sorted[1]

  const leaderPct = getCandidatePercentage(leader, totalVotes)
  const challengerPct = getCandidatePercentage(challenger, totalVotes)

  const leaderVotes = useCountUp(leader.votes)
  const challengerVotes = useCountUp(challenger.votes)
  const leaderPctDisplay = useCountUpDecimal(leaderPct, 800, 1)
  const challengerPctDisplay = useCountUpDecimal(challengerPct, 800, 1)

  return (
    <section className="animate-fade-up delay-100 relative">
      <div className="flex flex-col md:flex-row gap-gutter relative z-10">
        <div className="flex-1 glass-panel rounded-2xl p-gutter glow-gold relative overflow-hidden group">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tertiary-container to-secondary" />
          <div className="flex justify-between items-start mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-tertiary-container/20 border border-tertiary-container/30">
              <span className="material-symbols-outlined text-tertiary-container text-[16px] icon-fill">
                star
              </span>
              <span className="font-label-sm text-label-sm text-tertiary-container uppercase">
                Leading
              </span>
            </div>
            <span className="font-headline-md text-headline-md text-tertiary-container tabular-nums">
              {leaderPctDisplay}%
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div
                className={`w-20 h-20 rounded-full border-2 ${leader.dashboardRingClass} p-1 overflow-hidden`}
              >
                <img
                  className="w-full h-full object-cover rounded-full filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                  src={leader.avatar}
                  alt={leader.alt}
                />
              </div>
            </div>
            <div>
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">
                {leader.name}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {leader.party}
              </p>
              <div className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mt-2 tabular-nums">
                {leaderVotes.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-center justify-center shrink-0 w-16">
          <div className="w-px h-full bg-gradient-to-b from-transparent via-outline-variant/50 to-transparent" />
          <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant my-4">
            VS
          </div>
          <div className="w-px h-full bg-gradient-to-b from-transparent via-outline-variant/50 to-transparent" />
        </div>

        <div className="flex-1 glass-panel rounded-2xl p-gutter relative overflow-hidden group">
          <div className="flex justify-between items-start mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-primary-container/10 border border-primary-container/20">
              <span className="font-label-sm text-label-sm text-primary uppercase">
                Challenger
              </span>
            </div>
            <span className="font-headline-md text-headline-md text-primary tabular-nums">
              {challengerPctDisplay}%
            </span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <div
                className={`w-20 h-20 rounded-full border-2 ${challenger.dashboardRingClass} p-1 overflow-hidden`}
              >
                <img
                  className="w-full h-full object-cover rounded-full filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500"
                  src={challenger.avatar}
                  alt={challenger.alt}
                />
              </div>
            </div>
            <div>
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">
                {challenger.name}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {challenger.party}
              </p>
              <div className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mt-2 tabular-nums">
                {challengerVotes.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-gutter w-full h-4 rounded-full bg-surface-variant/50 overflow-hidden flex border border-outline-variant/20 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-tertiary to-tertiary-container relative bar-transition"
          style={{ width: `${leaderPct}%` }}
        >
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4yKSIvPjwvc3ZnPg==')] opacity-30" />
        </div>
        <div
          className="h-full bg-gradient-to-r from-primary-container to-primary relative bar-transition"
          style={{ width: `${challengerPct}%` }}
        />
      </div>
    </section>
  )
}

import { getStatusColor, getStatusLabel } from '../../data/states'
import { useElectionStore } from '../../store/electionStore'
import { useCountUp } from '../../hooks/useCountUp'

function StateCard({
  name,
  status,
  votes,
  progress,
}: {
  name: string
  status: 'voting' | 'closed' | 'not_started'
  votes: number
  progress: number
}) {
  const displayVotes = useCountUp(votes)
  const statusColor = getStatusColor(status)
  const borderTop =
    status === 'voting'
      ? 'border-t-primary'
      : status === 'closed'
        ? 'border-t-green-500'
        : 'border-t-outline'

  const barColor =
    status === 'voting'
      ? 'bg-gradient-to-r from-primary-container to-primary'
      : status === 'closed'
        ? 'bg-gradient-to-r from-green-500 to-green-400'
        : 'bg-outline/40'

  return (
    <div
      className={`glass-panel p-4 rounded-xl flex flex-col gap-4 border-t-2 ${borderTop} hover:bg-surface-variant/20 transition-colors`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-body-lg text-body-lg text-on-surface font-semibold">
            {name}
          </h4>
          <p
            className={`font-label-sm text-label-sm ${statusColor} flex items-center gap-1 mt-1`}
          >
            {status === 'voting' && (
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            )}
            {status === 'closed' && (
              <span className="material-symbols-outlined text-[14px] icon-fill">
                check_circle
              </span>
            )}
            {status === 'not_started' && (
              <span className="material-symbols-outlined text-[14px]">
                schedule
              </span>
            )}
            {getStatusLabel(status)}
          </p>
        </div>
        <span className="font-headline-md text-headline-md text-on-surface tabular-nums">
          {displayVotes.toLocaleString()}
        </span>
      </div>
      <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full bar-transition ${barColor}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}

export function StateGrid() {
  const states = useElectionStore((s) => s.states)

  return (
    <section className="animate-fade-up delay-200">
      <div className="flex items-center justify-between mb-6 border-b border-outline-variant/20 pb-4">
        <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">map</span>
          Regional Breakdown
        </h3>
        <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest bg-surface-variant/30 px-3 py-1 rounded-md">
          6 States Reporting
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
        {states.map((state) => (
          <StateCard
            key={state.id}
            name={state.name}
            status={state.status}
            votes={state.votes}
            progress={state.progress}
          />
        ))}
      </div>
    </section>
  )
}

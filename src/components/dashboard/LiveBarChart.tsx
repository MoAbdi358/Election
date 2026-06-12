import { motion } from 'framer-motion'
import { useElectionStore } from '../../store/electionStore'

export function LiveBarChart() {
  const chartHistory = useElectionStore((s) => s.chartHistory)
  const max = Math.max(...chartHistory, 1)

  return (
    <section className="animate-fade-up delay-300">
      <div className="glass-panel rounded-2xl p-gutter">
        <div className="flex items-center justify-between mb-6 border-b border-outline-variant/20 pb-4">
          <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-3">
            <span className="material-symbols-outlined text-primary">analytics</span>
            Live Trends
          </h3>
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Voting Velocity
          </span>
        </div>
        <div className="flex items-end gap-2 h-40">
          {chartHistory.map((value, index) => {
            const height = (value / max) * 100
            const isLatest = index === chartHistory.length - 1
            return (
              <motion.div
                key={`${index}-${value}`}
                className="flex-1 rounded-t-lg bg-gradient-to-t from-primary-container/60 to-primary-container relative overflow-hidden"
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  boxShadow: isLatest
                    ? '0 0 20px rgba(56, 189, 248, 0.4)'
                    : undefined,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/10" />
              </motion.div>
            )
          })}
        </div>
        <div className="flex justify-between mt-4 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
          <span>18:00</span>
          <span className="text-primary">Now</span>
        </div>
      </div>
    </section>
  )
}

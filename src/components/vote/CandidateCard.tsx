import { motion } from 'framer-motion'
import type { ElectionCandidate } from '../../data/candidates'

interface CandidateCardProps {
  candidate: ElectionCandidate
  selected: boolean
  onSelect: () => void
}

export function CandidateCard({
  candidate,
  selected,
  onSelect,
}: CandidateCardProps) {
  return (
    <motion.div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onSelect()
      }}
      whileHover={{ y: -4 }}
      className={`glass-card rounded-xl p-6 cursor-pointer hover:-translate-y-1 transition-all duration-300 group ${selected ? 'glow-active' : ''}`}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className={`w-24 h-24 rounded-full p-1 ${candidate.voteRingClass}`}>
          <img
            src={candidate.avatar}
            alt={candidate.name}
            className="w-full h-full rounded-full object-cover border-2 border-background"
          />
        </div>
        <div className="text-center">
          <h3 className="font-headline-md text-headline-md text-white font-bold">
            {candidate.name}
          </h3>
          <p
            className={`font-label-sm text-label-sm ${candidate.partyClass} uppercase tracking-widest mt-1`}
          >
            {candidate.party}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

import { useState } from 'react'
import { useElectionStore } from '../store/electionStore'
import { CandidateCard } from '../components/vote/CandidateCard'
import { SuccessOverlay } from '../components/vote/SuccessOverlay'
import { fireVoteConfetti } from '../components/vote/confetti'
import { AppLayout } from '../components/layout/AppLayout'
import { StarWatermarks } from '../components/layout/StarWatermarks'

export function VotePage() {
  const [voterId, setVoterId] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const candidates = useElectionStore((s) => s.candidates)
  const submitVote = useElectionStore((s) => s.submitVote)

  const handleSubmit = () => {
    if (!selectedId || !voterId.trim()) return

    fireVoteConfetti()
    submitVote(selectedId)
    setShowSuccess(true)

    setTimeout(() => {
      setShowSuccess(false)
      setVoterId('')
      setSelectedId(null)
    }, 2500)
  }

  return (
    <AppLayout footerFixed>
      <StarWatermarks />

      <main className="flex-1 mt-20 mb-24 md:mb-12 flex flex-col items-center justify-center p-container-margin md:p-section-gap relative z-10 overflow-hidden">
        <div className="w-full max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white font-extrabold tracking-tight drop-shadow-lg">
              Cast Your Vote
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
              Secure, real-time national voting portal. Connection strength
              optimal.
            </p>
          </div>

          <section className="glass-card rounded-2xl p-8 max-w-xl mx-auto shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <label
                className="block font-headline-md text-headline-md text-white mb-4 text-center"
                htmlFor="voterId"
              >
                Gali Aqoonsiga Cod-bixiyaha
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-2xl">
                  badge
                </span>
                <input
                  className="w-full bg-surface-container/50 border-2 border-outline-variant/50 focus:border-white focus:ring-0 rounded-xl py-4 pl-12 pr-4 font-headline-md text-headline-md text-center text-white placeholder-on-surface-variant/50 transition-all duration-300 backdrop-blur-md outline-none uppercase tracking-widest shadow-inner"
                  id="voterId"
                  placeholder="XXXX-XXXX-XXXX"
                  type="text"
                  value={voterId}
                  onChange={(e) => setVoterId(e.target.value)}
                />
              </div>
              <p className="text-center font-label-sm text-label-sm text-primary mt-3 uppercase tracking-widest opacity-80">
                National Identity Number
              </p>
            </div>
          </section>

          <div>
            <h2 className="font-headline-md text-headline-md text-center text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/20 pb-4 mb-gutter">
              Select Candidate
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  selected={selectedId === candidate.id}
                  onSelect={() => setSelectedId(candidate.id)}
                />
              ))}
            </div>
          </div>

          <div className="max-w-xl mx-auto">
            <button
              className="w-full bg-primary text-on-primary font-headline-md text-headline-md font-bold py-6 rounded-xl uppercase tracking-widest hover:bg-primary-container transition-colors duration-300 shadow-[0_0_20px_rgba(56,189,248,0.2)] hover:shadow-[0_0_30px_rgba(56,189,248,0.5)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed submit-glow"
              disabled={!selectedId || !voterId.trim()}
              onClick={handleSubmit}
            >
              Diiwaan-gali Codka
            </button>
          </div>
        </div>
      </main>

      <SuccessOverlay visible={showSuccess} />
    </AppLayout>
  )
}

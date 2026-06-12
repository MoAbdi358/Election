import { create } from 'zustand'
import { electionCandidates, type ElectionCandidate } from '../data/candidates'
import { initialStates, type SomaliState } from '../data/states'

export type CandidateState = ElectionCandidate

interface ElectionStore {
  totalVotes: number
  candidates: CandidateState[]
  states: SomaliState[]
  chartHistory: number[]
  submitVote: (candidateId: string) => void
  tickSimulator: () => void
}

function sumCandidateVotes(candidates: CandidateState[]) {
  return candidates.reduce((sum, c) => sum + c.votes, 0)
}

function bumpRandomActiveState(states: SomaliState[]): SomaliState[] {
  const active = states.filter((s) => s.status === 'voting')
  if (active.length === 0) return states

  const target = active[Math.floor(Math.random() * active.length)]
  const increment = Math.floor(Math.random() * 800) + 200

  return states.map((s) => {
    if (s.id !== target.id) return s
    const votes = s.votes + increment
    const progress = Math.min(100, s.progress + Math.random() * 3)
    return { ...s, votes, progress }
  })
}

function incrementCandidate(
  candidates: CandidateState[],
  id: string,
  amount = 1,
): CandidateState[] {
  return candidates.map((c) =>
    c.id === id ? { ...c, votes: c.votes + amount } : c,
  )
}

const seededStates = initialStates.map((s) => ({ ...s }))
const seededCandidates = electionCandidates.map((c) => ({ ...c }))

export const useElectionStore = create<ElectionStore>((set, get) => ({
  totalVotes: sumCandidateVotes(seededCandidates),
  candidates: seededCandidates,
  states: seededStates,
  chartHistory: [12, 18, 15, 22, 28, 24, 31, 35, 29, 38, 42, 36],

  submitVote: (candidateId: string) => {
    set((state) => {
      const candidates = incrementCandidate(
        state.candidates,
        candidateId,
        Math.floor(Math.random() * 50) + 10,
      )
      const states = bumpRandomActiveState(state.states)
      const chartHistory = [
        ...state.chartHistory.slice(-11),
        Math.floor(Math.random() * 30) + 20,
      ]
      return {
        candidates,
        states,
        chartHistory,
        totalVotes: sumCandidateVotes(candidates),
      }
    })
  },

  tickSimulator: () => {
    const { candidates } = get()
    const ids = candidates.map((c) => c.id)
    const randomId = ids[Math.floor(Math.random() * ids.length)]

    set((state) => {
      const candidates = incrementCandidate(
        state.candidates,
        randomId,
        Math.floor(Math.random() * 120) + 30,
      )
      const states = bumpRandomActiveState(state.states)
      const velocity = Math.floor(Math.random() * 40) + 15
      const chartHistory = [...state.chartHistory.slice(-11), velocity]
      return {
        candidates,
        states,
        chartHistory,
        totalVotes: sumCandidateVotes(candidates),
      }
    })
  },
}))

export function getLeadingCandidate(candidates: CandidateState[]) {
  return [...candidates].sort((a, b) => b.votes - a.votes)[0]
}

export function getCandidatePercentage(
  candidate: CandidateState,
  total: number,
) {
  if (total === 0) return 0
  return (candidate.votes / total) * 100
}

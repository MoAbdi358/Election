import { useEffect } from 'react'
import { useElectionStore } from '../store/electionStore'

export function useVoteSimulator(enabled = true) {
  const tickSimulator = useElectionStore((s) => s.tickSimulator)

  useEffect(() => {
    if (!enabled) return

    let timeoutId: ReturnType<typeof setTimeout>

    const schedule = () => {
      const delay = 2000 + Math.random() * 2000
      timeoutId = setTimeout(() => {
        tickSimulator()
        schedule()
      }, delay)
    }

    schedule()
    return () => clearTimeout(timeoutId)
  }, [enabled, tickSimulator])
}

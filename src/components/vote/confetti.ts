import confetti from 'canvas-confetti'

export function fireVoteConfetti() {
  const defaults = {
    spread: 360,
    ticks: 80,
    gravity: 0.8,
    decay: 0.94,
    startVelocity: 28,
    shapes: ['star'] as confetti.Shape[],
    colors: ['#38BDF8', '#FFFFFF', '#F59E0B', '#22C55E'],
  }

  confetti({
    ...defaults,
    particleCount: 60,
    origin: { x: 0.5, y: 0.55 },
    scalar: 1.2,
  })

  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 40,
      origin: { x: 0.3, y: 0.5 },
      scalar: 0.9,
    })
    confetti({
      ...defaults,
      particleCount: 40,
      origin: { x: 0.7, y: 0.5 },
      scalar: 0.9,
    })
  }, 150)
}

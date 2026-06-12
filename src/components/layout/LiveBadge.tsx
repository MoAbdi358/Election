interface LiveBadgeProps {
  variant?: 'green' | 'blue'
  label?: string
}

export function LiveBadge({ variant = 'green', label = 'Live' }: LiveBadgeProps) {
  if (variant === 'blue') {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 glow-blue">
        <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-widest">
          {label}
        </span>
      </div>
    )
  }

  return (
    <div className="ml-4 flex items-center gap-2 bg-surface-container-high/50 px-3 py-1 rounded-full border border-outline-variant/30">
      <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot" />
      <span className="font-label-sm text-label-sm text-green-400 uppercase tracking-widest">
        {label}
      </span>
    </div>
  )
}

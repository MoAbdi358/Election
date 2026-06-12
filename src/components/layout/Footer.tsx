interface FooterProps {
  fixed?: boolean
}

export function Footer({ fixed = false }: FooterProps) {
  const baseClass = fixed
    ? 'fixed bottom-0 w-full z-40 flex justify-between items-center px-container-margin h-12 bg-surface-dim/90 backdrop-blur-md border-t border-outline-variant/10 hidden md:flex'
    : 'mt-auto w-full flex justify-between items-center px-container-margin h-12 bg-surface-dim/90 backdrop-blur-md border-t border-outline-variant/10 z-40 relative'

  return (
    <footer className={baseClass}>
      <span className="text-on-surface font-bold font-label-sm text-label-sm uppercase tracking-widest">
        Systems Online | Connection Strength: High
      </span>
      <div className="flex gap-4">
        <a
          className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest hover:text-primary opacity-80 hover:opacity-100 transition-opacity"
          href="#"
        >
          Privacy Policy
        </a>
        <a
          className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest hover:text-primary opacity-80 hover:opacity-100 transition-opacity"
          href="#"
        >
          Terms of Service
        </a>
      </div>
    </footer>
  )
}

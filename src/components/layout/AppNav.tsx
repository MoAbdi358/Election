import { NavLink } from 'react-router-dom'
import { LiveBadge } from './LiveBadge'

const navItems = [
  { to: '/vote', label: 'Voting Station', icon: 'how_to_vote' },
  { to: '/dashboard', label: 'Results Dashboard', icon: 'analytics' },
] as const

function NavTab({ to, label, icon }: (typeof navItems)[number]) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-2.5 px-5 py-2.5 rounded-full font-label-sm text-label-sm uppercase tracking-widest transition-all duration-300 active:scale-[0.98] ${
          isActive
            ? 'bg-primary-container/20 text-primary border border-primary/30 shadow-[0_0_16px_rgba(56,189,248,0.25)] font-bold'
            : 'text-on-surface-variant border border-transparent hover:text-on-surface hover:bg-surface-container/40 font-medium'
        }`
      }
    >
      {({ isActive }) => (
        <>
          <span
            className={`material-symbols-outlined text-[20px] ${isActive ? 'filled-icon' : ''}`}
          >
            {icon}
          </span>
          <span className="hidden sm:inline">{label}</span>
        </>
      )}
    </NavLink>
  )
}

export function TopNav() {
  return (
    <nav className="fixed top-0 w-full z-50 h-20 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-[0_0_20px_rgba(56,189,248,0.08)] hidden md:block">
      <div className="h-full max-w-7xl mx-auto px-container-margin grid grid-cols-[1fr_auto_1fr] items-center gap-4">
        <NavLink
          to="/vote"
          className="flex items-center gap-2 font-headline-md text-headline-md text-on-surface justify-self-start hover:opacity-90 transition-opacity"
        >
          <span className="material-symbols-outlined text-white text-2xl filled-icon">
            star
          </span>
          <span className="font-extrabold tracking-tight">Doorashada</span>
          <LiveBadge />
        </NavLink>

        <div className="glass-panel rounded-full p-1.5 flex items-center gap-1 justify-self-center">
          {navItems.map((item) => (
            <NavTab key={item.to} {...item} />
          ))}
        </div>

        <div className="flex items-center gap-2 justify-self-end glass-panel rounded-full px-4 py-2 min-w-0">
          <div className="w-2 h-2 rounded-full bg-green-500 pulse-dot shrink-0" />
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest truncate hidden xl:inline">
            System Online
          </span>
        </div>
      </div>
    </nav>
  )
}

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 h-[4.5rem] bg-surface/90 backdrop-blur-xl border-t border-outline-variant/20 md:hidden">
      <div className="h-full flex items-stretch px-2 pt-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center justify-center gap-0.5 rounded-xl mx-1 mb-1 transition-all duration-300 ${
                isActive
                  ? 'text-primary bg-primary-container/10 border border-primary/20 shadow-[0_0_12px_rgba(56,189,248,0.2)]'
                  : 'text-on-surface-variant'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`material-symbols-outlined text-[22px] ${isActive ? 'filled-icon' : ''}`}
                >
                  {item.icon}
                </span>
                <span
                  className={`font-label-sm text-[10px] uppercase tracking-wider ${isActive ? 'font-bold' : 'font-medium'}`}
                >
                  {item.label.split(' ')[0]}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

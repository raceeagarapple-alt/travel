import { NavLink } from 'react-router-dom'
import { BookMarked, CalendarDays, Lightbulb } from 'lucide-react'

export function TopNav() {
  return (
    <header className="topNav">
      <div className="topNavInner">
        <div className="brand">
          <div className="brandTitle">Portugal Graduation Trip</div>
          <div className="brandSubtitle">September 2026 - 10-day planning dashboard</div>
        </div>

        <nav className="navLinks" aria-label="Primary">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? 'navLink navLinkActive' : 'navLink')}
            end
          >
            <CalendarDays size={16} />
            Itinerary Dashboard
          </NavLink>
          <NavLink
            to="/parking-lot"
            className={({ isActive }) => (isActive ? 'navLink navLinkActive' : 'navLink')}
          >
            <Lightbulb size={16} />
            Idea Parking
          </NavLink>
          <NavLink
            to="/research"
            className={({ isActive }) => (isActive ? 'navLink navLinkActive' : 'navLink')}
          >
            <BookMarked size={16} />
            Research Hub
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

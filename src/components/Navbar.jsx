import { CalendarCheck2, Compass, Ticket } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

/**
 * Sticky mobile-first navigation bar shared across all pages.
 * Uses `NavLink` from `react-router-dom` so the active route is automatically
 * highlighted for the user.
 */
export function Navbar() {
  const navLinkClass = ({ isActive }) =>
    [
      'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
      isActive
        ? 'bg-emerald-50 text-emerald-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 text-slate-900 transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight">
              TurfBook
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 sm:block">
              Turfs, Courts &amp; Nets
            </span>
          </div>
        </Link>

        {/* Navigation links */}
        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={navLinkClass}>
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Browse Courts</span>
          </NavLink>
          <NavLink to="/my-bookings" className={navLinkClass}>
            <Ticket className="h-4 w-4" aria-hidden="true" />
            <span>My Bookings</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

import { ArrowRight, Layers, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/Button.jsx';

const SPORT_BADGE_STYLES = {
  Football: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Badminton: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  Cricket: 'bg-amber-50 text-amber-800 ring-amber-600/20',
};

/**
 * Displays a single sports turf/court card with image, sport badge,
 * surface, location, hourly ₹ pricing, and a link to its booking flow.
 *
 * @param {{ court: import('../../data/mockCourts.js').mockCourts[0] }} props
 */
export function CourtCard({ court }) {
  const badgeStyle =
    SPORT_BADGE_STYLES[court.sport] ??
    'bg-slate-100 text-slate-700 ring-slate-600/20';

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
      {/* Cover image with sport badge overlay */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100">
        <img
          src={court.image}
          alt={court.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset backdrop-blur-sm ${badgeStyle}`}
        >
          {court.sport}
        </span>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-semibold leading-snug text-slate-900">
            {court.title}
          </h2>
          <div className="shrink-0 text-right">
            <span className="text-lg font-bold text-slate-900">
              ₹{court.pricePerHour.toLocaleString('en-IN')}
            </span>
            <span className="block text-xs text-slate-500">/ hour</span>
          </div>
        </div>

        <div className="mt-2.5 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{court.location}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
            <span>{court.surface}</span>
          </p>
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {court.description}
        </p>

        <div className="mt-5 pt-1">
          <Link to={`/book/${court.id}`} className="block">
            <Button variant="primary" className="w-full">
              <span>Book Slot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CourtCard;

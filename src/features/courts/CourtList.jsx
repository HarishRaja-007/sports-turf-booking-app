import { SearchX } from 'lucide-react';
import { EmptyState } from '../../components/EmptyState.jsx';
import { CourtGridSkeleton } from '../../components/Loader.jsx';
import { CourtCard } from './CourtCard.jsx';

const SPORT_FILTERS = ['All', 'Football', 'Badminton', 'Cricket'];

/**
 * Renders sport category filter pills and a responsive grid of courts,
 * handling loading skeletons and empty filter results cleanly.
 *
 * @param {{
 *   courts: Array<Object>,
 *   selectedSport: string,
 *   onSelectSport: (sport: string) => void,
 *   isLoading: boolean,
 *   error: string | null,
 *   onRetry?: () => void
 * }} props
 */
export function CourtList({
  courts,
  selectedSport,
  onSelectSport,
  isLoading,
  error,
  onRetry,
}) {
  const filteredCourts =
    selectedSport === 'All'
      ? courts
      : courts.filter((court) => court.sport === selectedSport);

  return (
    <section aria-label="Available courts and turfs" className="space-y-6">
      {/* Category filter pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter by sport" className="flex flex-wrap gap-2">
          {SPORT_FILTERS.map((sport) => {
            const isActive = selectedSport === sport;
            return (
              <button
                key={sport}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectSport(sport)}
                className={[
                  'rounded-full px-4 py-2 text-sm font-medium transition-all',
                  isActive
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900',
                ].join(' ')}
              >
                {sport}
              </button>
            );
          })}
        </div>

        {!isLoading && !error && (
          <p className="text-sm text-slate-500">
            Showing <span className="font-semibold text-slate-900">{filteredCourts.length}</span>{' '}
            {filteredCourts.length === 1 ? 'venue' : 'venues'}
          </p>
        )}
      </div>

      {/* Loading, Error, Empty, or Grid state */}
      {isLoading ? (
        <CourtGridSkeleton count={6} />
      ) : error ? (
        <EmptyState
          icon={SearchX}
          title="Could not load venues"
          subtitle={error}
          actionLabel="Try Again"
          onAction={onRetry}
        />
      ) : filteredCourts.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title={`No ${selectedSport} venues found`}
          subtitle="Try switching back to All sports to explore available turfs and courts."
          actionLabel="Show All Venues"
          onAction={() => onSelectSport('All')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCourts.map((court) => (
            <CourtCard key={court.id} court={court} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CourtList;

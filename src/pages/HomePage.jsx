import { useEffect, useState } from 'react';
import { CourtList } from '../features/courts/CourtList.jsx';
import { getCourts } from '../services/mockApi.js';

/**
 * Landing page displaying the catalog of Football turfs, Badminton courts,
 * and Cricket nets with sport-category filtering.
 */
export function HomePage() {
  const [courts, setCourts] = useState([]);
  const [selectedSport, setSelectedSport] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    async function fetchCourts() {
      try {
        const data = await getCourts();
        if (!isCancelled) {
          setCourts(data);
          setError(null);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch venues.');
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchCourts();
    return () => {
      isCancelled = true;
    };
  }, [retryCount]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setRetryCount((count) => count + 1);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Page header */}
      <div className="mb-8 max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          Instant Hourly Slot Booking
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Book a Turf, Court, or Cricket Net
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Pick your sport, choose an open 1-hour slot over the next 7 days, and
          lock in your match in seconds.
        </p>
      </div>

      <CourtList
        courts={courts}
        selectedSport={selectedSport}
        onSelectSport={setSelectedSport}
        isLoading={isLoading}
        error={error}
        onRetry={handleRetry}
      />
    </div>
  );
}

export default HomePage;

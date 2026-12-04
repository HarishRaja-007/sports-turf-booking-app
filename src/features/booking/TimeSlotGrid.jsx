import { Clock } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Loader } from '../../components/Loader.jsx';
import { getBookedSlots } from '../../services/mockApi.js';
import { generateHourlySlots, isSlotInPast } from '../../utils/dateHelpers.js';

/**
 * Displays hourly time slots (06:00 AM - 10:00 PM) for the chosen court & date.
 * Automatically fetches already-booked slots whenever `courtId`, `selectedDate`,
 * or `refreshTrigger` changes, and disables past or already-booked slots.
 *
 * @param {{
 *   courtId: string,
 *   selectedDate: string,
 *   selectedSlot: { id: string, hour24: number, label: string } | null,
 *   onSelectSlot: (slot: { id: string, hour24: number, label: string }) => void,
 *   refreshTrigger?: number
 * }} props
 */
export function TimeSlotGrid({
  courtId,
  selectedDate,
  selectedSlot,
  onSelectSlot,
  refreshTrigger = 0,
}) {
  const allSlots = useMemo(() => generateHourlySlots(), []);
  const [bookedSlotIds, setBookedSlotIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function fetchAvailability() {
      setIsLoading(true);
      setError(null);
      try {
        const booked = await getBookedSlots(courtId, selectedDate);
        if (!isCancelled) {
          setBookedSlotIds(booked);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load slot availability.',
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    if (courtId && selectedDate) {
      fetchAvailability();
    }

    return () => {
      isCancelled = true;
    };
  }, [courtId, selectedDate, refreshTrigger]);

  const bookedSet = useMemo(() => new Set(bookedSlotIds), [bookedSlotIds]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <label className="block text-sm font-semibold text-slate-900">
            2. Choose 1-Hour Time Slot
          </label>
          <p className="mt-0.5 text-xs text-slate-500">
            All times are in local time (IST).
          </p>
        </div>

        {/* Status legend */}
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-slate-300 bg-white" />
            Available
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
            Selected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
            Unavailable
          </span>
        </div>
      </div>

      {isLoading ? (
        <Loader label="Checking live slot availability..." className="py-8" />
      ) : error ? (
        <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
          {allSlots.map((slot) => {
            const isBooked = bookedSet.has(slot.id);
            const isPast = isSlotInPast(selectedDate, slot.hour24);
            const isDisabled = isBooked || isPast;
            const isSelected = selectedSlot?.id === slot.id && !isDisabled;

            let statusTag = 'Open';
            if (isBooked) statusTag = 'Booked';
            else if (isPast) statusTag = 'Unavailable';

            return (
              <button
                key={slot.id}
                type="button"
                disabled={isDisabled}
                onClick={() => onSelectSlot(slot)}
                aria-pressed={isSelected}
                className={[
                  'flex items-center justify-between rounded-xl border px-3.5 py-3 text-left transition-all',
                  isDisabled
                    ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
                    : isSelected
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-600/20'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/30',
                ].join(' ')}
              >
                <span className="flex items-center gap-2 text-xs font-semibold sm:text-sm">
                  <Clock
                    className={[
                      'h-3.5 w-3.5 shrink-0',
                      isDisabled
                        ? 'text-slate-400'
                        : isSelected
                          ? 'text-emerald-600'
                          : 'text-slate-500',
                    ].join(' ')}
                    aria-hidden="true"
                  />
                  <span>{slot.label}</span>
                </span>

                <span
                  className={[
                    'ml-2 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold',
                    isBooked
                      ? 'bg-rose-100 text-rose-700'
                      : isPast
                        ? 'bg-slate-200 text-slate-500'
                        : isSelected
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-50 text-emerald-700',
                  ].join(' ')}
                >
                  {isSelected ? 'Selected' : statusTag}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TimeSlotGrid;

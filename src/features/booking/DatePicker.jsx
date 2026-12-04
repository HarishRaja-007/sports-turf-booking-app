import { useMemo } from 'react';
import { getNext7Days } from '../../utils/dateHelpers.js';

/**
 * Horizontal scrollable 7-day date selector starting from today.
 *
 * @param {{
 *   selectedDate: string,
 *   onSelectDate: (dateStr: string) => void
 * }} props
 */
export function DatePicker({ selectedDate, onSelectDate }) {
  // Memoize so the 7-day list isn't recalculated on every re-render
  const days = useMemo(() => getNext7Days(), []);

  return (
    <div>
      <label className="block text-sm font-semibold text-slate-900">
        1. Choose Date
      </label>
      <p className="mt-0.5 text-xs text-slate-500">
        Bookings are open for the next 7 days.
      </p>

      <div
        role="radiogroup"
        aria-label="Select booking date"
        className="mt-3 flex gap-2.5 overflow-x-auto pb-2"
      >
        {days.map((day) => {
          const isSelected = selectedDate === day.dateStr;

          return (
            <button
              key={day.dateStr}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectDate(day.dateStr)}
              className={[
                'flex min-w-[78px] shrink-0 flex-col items-center rounded-2xl border px-3 py-3 text-center transition-all',
                isSelected
                  ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/40',
              ].join(' ')}
            >
              <span
                className={[
                  'text-[11px] font-semibold uppercase tracking-wide',
                  isSelected ? 'text-emerald-100' : 'text-slate-500',
                ].join(' ')}
              >
                {day.isToday ? 'Today' : day.dayName}
              </span>
              <span className="mt-1 text-xl font-bold leading-none">
                {day.dayNumber}
              </span>
              <span
                className={[
                  'mt-1 text-xs font-medium',
                  isSelected ? 'text-emerald-100' : 'text-slate-500',
                ].join(' ')}
              >
                {day.monthLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default DatePicker;

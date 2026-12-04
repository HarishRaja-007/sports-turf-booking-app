import { Calendar, Clock, Hourglass, MapPin } from 'lucide-react';
import { format, parseISO } from 'date-fns';

/**
 * Sticky live summary card displaying selected court, date, time slot,
 * 1-hour duration, and total price in ₹.
 *
 * @param {{
 *   court: Object,
 *   selectedDate: string,
 *   selectedSlot: { id: string, label: string } | null
 * }} props
 */
export function BookingSummary({ court, selectedDate, selectedSlot }) {
  const formattedDate = selectedDate
    ? format(parseISO(selectedDate), 'EEE, dd MMM yyyy')
    : 'Not selected';

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <h2 className="text-base font-semibold text-slate-900">Booking Summary</h2>

      {/* Venue preview */}
      <div className="mt-4 flex items-center gap-3.5 border-b border-slate-100 pb-4">
        <img
          src={court.image}
          alt={court.title}
          className="h-16 w-16 shrink-0 rounded-xl object-cover"
        />
        <div className="min-w-0">
          <span className="inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            {court.sport}
          </span>
          <h3 className="mt-1 truncate text-sm font-semibold text-slate-900">
            {court.title}
          </h3>
          <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>{court.location}</span>
          </p>
        </div>
      </div>

      {/* Selected details */}
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-2 text-slate-500">
            <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>Date</span>
          </dt>
          <dd className="font-medium text-slate-900">{formattedDate}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-2 text-slate-500">
            <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>Time Slot</span>
          </dt>
          <dd className="font-medium text-slate-900">
            {selectedSlot ? selectedSlot.label : 'Select a slot'}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt className="flex items-center gap-2 text-slate-500">
            <Hourglass className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>Duration</span>
          </dt>
          <dd className="font-medium text-slate-900">
            1 Hour ({court.durationMinutes} mins)
          </dd>
        </div>
      </dl>

      {/* Total price */}
      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
        <span className="text-sm font-semibold text-slate-700">Total Amount</span>
        <span className="text-xl font-bold text-slate-900">
          ₹{court.pricePerHour.toLocaleString('en-IN')}
        </span>
      </div>
    </aside>
  );
}

export default BookingSummary;

import {
  AlertCircle,
  Calendar,
  Clock,
  MapPin,
  Ticket,
  User,
  XCircle,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { Loader } from '../components/Loader.jsx';
import { cancelBooking, getUserBookings } from '../services/mockApi.js';

const STATUS_BADGE_STYLES = {
  CONFIRMED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  CANCELLED: 'bg-rose-50 text-rose-700 ring-rose-600/20',
};

/**
 * Displays all saved bookings sorted newest first, with inline
 * cancellation confirmation that immediately frees the slot.
 */
export function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshCount, setRefreshCount] = useState(0);

  // Tracks which booking is currently asking for cancel confirmation or in-flight
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);
  const [actionError, setActionError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function fetchBookings() {
      try {
        const data = await getUserBookings();
        if (!isCancelled) {
          setBookings(data);
          setError(null);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load your bookings.',
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    fetchBookings();
    return () => {
      isCancelled = true;
    };
  }, [refreshCount]);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setRefreshCount((count) => count + 1);
  }

  async function handleConfirmCancel(bookingId) {
    setCancellingId(bookingId);
    setActionError(null);

    try {
      await cancelBooking(bookingId);
      setConfirmingId(null);
      // Re-fetch from mockApi so UI stays in sync with localStorage
      const updated = await getUserBookings();
      setBookings(updated);
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : 'Could not cancel booking.',
      );
    } finally {
      setCancellingId(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Page header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            My Bookings
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            View your upcoming matches, booking references, or cancel a slot to
            free it up.
          </p>
        </div>

        {bookings.length > 0 && (
          <Link to="/">
            <Button variant="outline">Book Another Slot</Button>
          </Link>
        )}
      </div>

      {actionError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{actionError}</span>
        </div>
      )}

      {isLoading ? (
        <Loader label="Loading your bookings..." />
      ) : error ? (
        <EmptyState
          icon={AlertCircle}
          title="Could not load bookings"
          subtitle={error}
          actionLabel="Try Again"
          onAction={handleRetry}
        />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={Ticket}
          title="No bookings yet"
          subtitle="You haven't reserved any turfs or courts yet. Pick a venue and lock in your next 1-hour game."
          actionLabel="Browse Courts"
          actionTo="/"
        />
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const isConfirmed = booking.status === 'CONFIRMED';
            const isConfirming = confirmingId === booking.id;
            const isCancelling = cancellingId === booking.id;
            const badgeStyle =
              STATUS_BADGE_STYLES[booking.status] ??
              'bg-slate-100 text-slate-700 ring-slate-600/20';

            return (
              <article
                key={booking.id}
                className={[
                  'rounded-2xl border bg-white p-5 shadow-xs transition-all sm:p-6',
                  isConfirmed ? 'border-slate-200' : 'border-slate-200/80 bg-slate-50/60',
                ].join(' ')}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  {/* Left: Court & booking metadata */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${badgeStyle}`}
                      >
                        {booking.status}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                        {booking.sport}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-500">
                        Ref: {booking.id}
                      </span>
                    </div>

                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        {booking.courtTitle}
                      </h2>
                      {booking.location && (
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>{booking.location}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span>
                          {format(parseISO(booking.date), 'EEE, dd MMM yyyy')}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span>{booking.slotLabel ?? booking.slotId}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        <span>{booking.playerName}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right: Price & cancel action */}
                  <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-100 pt-4 sm:items-end sm:border-t-0 sm:pt-0">
                    <div className="sm:text-right">
                      <span className="text-xs font-medium text-slate-500">
                        Total Paid
                      </span>
                      <p className="text-xl font-bold text-slate-900">
                        ₹{Number(booking.pricePaid ?? 0).toLocaleString('en-IN')}
                      </p>
                    </div>

                    {isConfirmed && (
                      <div className="flex flex-wrap items-center gap-2">
                        {isConfirming ? (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={isCancelling}
                              onClick={() => setConfirmingId(null)}
                            >
                              Keep Slot
                            </Button>
                            <Button
                              variant="danger"
                              size="sm"
                              isLoading={isCancelling}
                              onClick={() => handleConfirmCancel(booking.id)}
                            >
                              Confirm Cancel
                            </Button>
                          </>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setConfirmingId(booking.id)}
                            className="text-rose-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
                          >
                            <XCircle className="h-4 w-4" aria-hidden="true" />
                            <span>Cancel Booking</span>
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default MyBookingsPage;

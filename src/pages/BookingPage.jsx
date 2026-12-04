import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck2,
  Check,
  MapPin,
  SearchX,
  Ticket,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Button } from '../components/Button.jsx';
import { EmptyState } from '../components/EmptyState.jsx';
import { Loader } from '../components/Loader.jsx';
import { BookingForm } from '../features/booking/BookingForm.jsx';
import { BookingSummary } from '../features/booking/BookingSummary.jsx';
import { DatePicker } from '../features/booking/DatePicker.jsx';
import { TimeSlotGrid } from '../features/booking/TimeSlotGrid.jsx';
import { createBooking, getCourtById } from '../services/mockApi.js';
import { getNext7Days } from '../utils/dateHelpers.js';

/**
 * Multi-step booking page:
 * Step 1: Select Date & 1-Hour Slot
 * Step 2: Enter Player / Team Details
 * Step 3: Confirmation Screen with unique Booking Reference ID (TRF-XXXX)
 */
export function BookingPage() {
  const { courtId } = useParams();
  const initialDate = useMemo(() => getNext7Days()[0]?.dateStr ?? '', []);

  const [court, setCourt] = useState(null);
  const [isLoadingCourt, setIsLoadingCourt] = useState(true);
  const [courtError, setCourtError] = useState(null);

  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(initialDate);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [slotRefreshTrigger, setSlotRefreshTrigger] = useState(0);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function fetchCourt() {
      setIsLoadingCourt(true);
      setCourtError(null);
      try {
        const data = await getCourtById(courtId);
        if (!isCancelled) {
          setCourt(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setCourtError(
            err instanceof Error ? err.message : 'Failed to load court details.',
          );
        }
      } finally {
        if (!isCancelled) {
          setIsLoadingCourt(false);
        }
      }
    }

    fetchCourt();
    return () => {
      isCancelled = true;
    };
  }, [courtId]);

  function handleDateChange(newDate) {
    setSelectedDate(newDate);
    // Clear selected slot when switching dates so user never submits a stale slot
    setSelectedSlot(null);
  }

  function handleBackToSlots() {
    setSubmitError(null);
    setSlotRefreshTrigger((prev) => prev + 1);
    setStep(1);
  }

  async function handleConfirmBooking(playerDetails) {
    if (!court || !selectedDate || !selectedSlot) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const saved = await createBooking({
        courtId: court.id,
        date: selectedDate,
        slotId: selectedSlot.id,
        slotLabel: selectedSlot.label,
        ...playerDetails,
      });
      setConfirmedBooking(saved);
      setStep(3);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not complete booking. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoadingCourt) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <Loader label="Loading venue details..." />
      </div>
    );
  }

  if (courtError || !court) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <EmptyState
          icon={SearchX}
          title="Venue not found"
          subtitle={
            courtError ??
            'The turf or court you are looking for does not exist or may have been removed.'
          }
          actionLabel="Browse All Courts"
          actionTo="/"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Top breadcrumb */}
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Courts</span>
      </Link>

      {/* Venue header & step indicator */}
      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            {court.sport}
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {court.title}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
            <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <span>
              {court.location} &bull; {court.surface}
            </span>
          </p>
        </div>

        {/* 3-step indicator */}
        <ol className="flex items-center gap-2 text-xs font-semibold">
          {[
            { num: 1, label: 'Date & Time' },
            { num: 2, label: 'Details' },
            { num: 3, label: 'Confirmed' },
          ].map((item, idx) => {
            const isCompleted = step > item.num;
            const isCurrent = step === item.num;

            return (
              <li key={item.num} className="flex items-center gap-2">
                {idx > 0 && <span className="h-px w-4 bg-slate-300" />}
                <span
                  className={[
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1',
                    isCurrent
                      ? 'bg-slate-900 text-white'
                      : isCompleted
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-500',
                  ].join(' ')}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <span>{item.num}.</span>
                  )}
                  <span>{item.label}</span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Confirmation State (Step 3) */}
      {step === 3 && confirmedBooking ? (
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CalendarCheck2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-slate-900">
              Booking Confirmed!
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Your slot has been reserved. Keep your booking reference handy at
              the venue.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2">
              <span className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                Reference ID
              </span>
              <span className="font-mono text-lg font-bold text-emerald-900">
                {confirmedBooking.id}
              </span>
            </div>
          </div>

          <dl className="mt-6 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-slate-50/70 px-4 text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Venue</dt>
              <dd className="font-semibold text-slate-900">
                {confirmedBooking.courtTitle}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Date</dt>
              <dd className="font-semibold text-slate-900">
                {format(parseISO(confirmedBooking.date), 'EEE, dd MMM yyyy')}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Time Slot</dt>
              <dd className="font-semibold text-slate-900">
                {confirmedBooking.slotLabel}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Player / Team</dt>
              <dd className="font-semibold text-slate-900">
                {confirmedBooking.playerName}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Contact</dt>
              <dd className="text-right font-medium text-slate-900">
                {confirmedBooking.playerPhone} &bull; {confirmedBooking.playerEmail}
              </dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-500">Total Price</dt>
              <dd className="text-base font-bold text-emerald-700">
                ₹{confirmedBooking.pricePaid.toLocaleString('en-IN')}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/my-bookings">
              <Button variant="primary" className="w-full sm:w-auto">
                <Ticket className="h-4 w-4" aria-hidden="true" />
                <span>View My Bookings</span>
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" className="w-full sm:w-auto">
                Book Another Slot
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        /* Step 1 & Step 2 two-column layout with sticky summary */
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
            {step === 1 ? (
              <div className="space-y-8">
                <DatePicker
                  selectedDate={selectedDate}
                  onSelectDate={handleDateChange}
                />

                <TimeSlotGrid
                  courtId={court.id}
                  selectedDate={selectedDate}
                  selectedSlot={selectedSlot}
                  onSelectSlot={setSelectedSlot}
                  refreshTrigger={slotRefreshTrigger}
                />

                <div className="flex justify-end border-t border-slate-100 pt-5">
                  <Button
                    variant="primary"
                    size="lg"
                    disabled={!selectedSlot}
                    onClick={() => setStep(2)}
                  >
                    <span>Continue to Player Details</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            ) : (
              <BookingForm
                onBack={handleBackToSlots}
                onSubmit={handleConfirmBooking}
                isSubmitting={isSubmitting}
                submitError={submitError}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <BookingSummary
              court={court}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingPage;

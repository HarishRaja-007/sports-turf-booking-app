import { AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/Button.jsx';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\d{10}$/;

/**
 * Step 2 form collecting player/team contact details with inline validation.
 *
 * @param {{
 *   initialValues?: { playerName?: string, playerEmail?: string, playerPhone?: string, notes?: string },
 *   onBack: () => void,
 *   onSubmit: (formData: { playerName: string, playerEmail: string, playerPhone: string, notes: string }) => Promise<void>,
 *   isSubmitting: boolean,
 *   submitError: string | null
 * }} props
 */
export function BookingForm({
  initialValues,
  onBack,
  onSubmit,
  isSubmitting,
  submitError,
}) {
  const [formData, setFormData] = useState({
    playerName: initialValues?.playerName ?? '',
    playerEmail: initialValues?.playerEmail ?? '',
    playerPhone: initialValues?.playerPhone ?? '',
    notes: initialValues?.notes ?? '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-level error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  }

  function validate() {
    const nextErrors = {};
    const trimmedName = formData.playerName.trim();
    const trimmedEmail = formData.playerEmail.trim();
    const digitsOnlyPhone = formData.playerPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.playerName = 'Please enter a player or team name (at least 2 characters).';
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.playerEmail = 'Please enter a valid email address.';
    }

    if (!PHONE_REGEX.test(digitsOnlyPhone)) {
      nextErrors.playerPhone = 'Please enter a valid 10-digit mobile number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    await onSubmit({
      playerName: formData.playerName.trim(),
      playerEmail: formData.playerEmail.trim(),
      playerPhone: formData.playerPhone.replace(/\D/g, ''),
      notes: formData.notes.trim(),
    });
  }

  const inputClass = (hasError) =>
    [
      'mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-xs transition-colors',
      'placeholder:text-slate-400 focus:outline-none focus:ring-2',
      hasError
        ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
        : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20',
    ].join(' ');

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">
          Player &amp; Contact Details
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          We&apos;ll attach your booking reference ID to these details.
        </p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-700"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Player / Team Name */}
      <div>
        <label htmlFor="playerName" className="block text-sm font-medium text-slate-700">
          Player or Team Name <span className="text-rose-600">*</span>
        </label>
        <input
          id="playerName"
          name="playerName"
          type="text"
          value={formData.playerName}
          onChange={handleChange}
          placeholder="e.g., Aarav Sharma or Strikers FC"
          aria-invalid={Boolean(errors.playerName)}
          className={inputClass(errors.playerName)}
        />
        {errors.playerName && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.playerName}
          </p>
        )}
      </div>

      {/* Email & Phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="playerEmail" className="block text-sm font-medium text-slate-700">
            Email Address <span className="text-rose-600">*</span>
          </label>
          <input
            id="playerEmail"
            name="playerEmail"
            type="email"
            value={formData.playerEmail}
            onChange={handleChange}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.playerEmail)}
            className={inputClass(errors.playerEmail)}
          />
          {errors.playerEmail && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.playerEmail}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="playerPhone" className="block text-sm font-medium text-slate-700">
            Phone Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="playerPhone"
            name="playerPhone"
            type="tel"
            inputMode="numeric"
            value={formData.playerPhone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.playerPhone)}
            className={inputClass(errors.playerPhone)}
          />
          {errors.playerPhone && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.playerPhone}
            </p>
          )}
        </div>
      </div>

      {/* Optional Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-700">
          Notes <span className="text-xs font-normal text-slate-400">(Optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          placeholder="Need bibs, extra shuttlecocks, or bowling machine setup?"
          className={inputClass(false)}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Slots</span>
        </Button>

        <Button type="submit" variant="primary" isLoading={isSubmitting}>
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Confirm Booking</span>
        </Button>
      </div>
    </form>
  );
}

export default BookingForm;

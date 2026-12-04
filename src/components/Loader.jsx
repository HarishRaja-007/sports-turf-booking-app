import { Loader2 } from 'lucide-react';

/**
 * Centered spinner for async data loading states.
 *
 * @param {{ label?: string, className?: string }} props
 */
export function Loader({ label = 'Loading...', className = '' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 py-10 text-slate-500 ${className}`}
    >
      <Loader2 className="h-7 w-7 animate-spin text-emerald-600" aria-hidden="true" />
      {label && <p className="text-sm font-medium">{label}</p>}
    </div>
  );
}

/**
 * Animated skeleton card matching `CourtCard` layout while courts are loading.
 */
export function CourtCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="h-48 w-full animate-pulse bg-slate-200" />
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <div className="h-5 w-20 animate-pulse rounded-full bg-slate-200" />
          <div className="h-5 w-16 animate-pulse rounded bg-slate-200" />
        </div>
        <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
        <div className="space-y-2 pt-1">
          <div className="h-3.5 w-full animate-pulse rounded bg-slate-100" />
          <div className="h-3.5 w-5/6 animate-pulse rounded bg-slate-100" />
        </div>
        <div className="pt-2">
          <div className="h-10 w-full animate-pulse rounded-xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

/**
 * Responsive grid of `CourtCardSkeleton` placeholders.
 *
 * @param {{ count?: number }} props
 */
export function CourtGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => (
        <CourtCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default Loader;

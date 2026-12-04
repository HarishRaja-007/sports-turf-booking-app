import { Inbox } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button.jsx';

/**
 * Reusable empty-state card shown when a list has no items or a resource isn't found.
 *
 * @param {{
 *   icon?: import('react').ComponentType<{ className?: string }>,
 *   title: string,
 *   subtitle?: string,
 *   actionLabel?: string,
 *   actionTo?: string,
 *   onAction?: () => void
 * }} props
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  subtitle,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      {subtitle && (
        <p className="mt-1.5 max-w-md text-sm text-slate-500">{subtitle}</p>
      )}
      {actionLabel && actionTo && (
        <Link to={actionTo} className="mt-5">
          <Button variant="primary">{actionLabel}</Button>
        </Link>
      )}
      {actionLabel && !actionTo && onAction && (
        <Button variant="primary" onClick={onAction} className="mt-5">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default EmptyState;

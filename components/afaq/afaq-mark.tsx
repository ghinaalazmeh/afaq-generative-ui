import { cn } from '@/lib/utils'

/** A pointed Levantine arch framing a horizon line — "afaq" means horizons. */
export function AfaqMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M5 20V11.5C5 7.9 8.1 5 12 5s7 2.9 7 6.5V20"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path d="M4 15.5h16" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="12" cy="15.5" r="1.9" fill="currentColor" />
      </svg>
    </span>
  )
}

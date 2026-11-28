import { formatDay } from '../../../utils/dates'

const dayButtonClassName =
  'relative z-10 grid h-10 w-10 place-items-center rounded-full text-sm transition'

/**
 * Renders a calendar date with booking and selection states.
 * @param {object} props Date, status flags, range position, and selection callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function CalendarDay({
  date,
  day,
  booked,
  checkoutOnly,
  past,
  disabled,
  isStart,
  isEnd,
  inRange,
  showBand,
  bandSide,
  onChoose,
}) {
  const dayStyle = checkoutOnly
    ? `border border-accent bg-sand text-accent-dark ${isEnd ? 'ring-2 ring-brand/30' : ''}`
    : booked
      ? 'bg-red-50 text-red-700 line-through'
      : isStart || isEnd
        ? 'bg-brand text-white'
        : past
          ? 'text-muted-faint'
          : inRange
            ? 'text-brand'
            : 'hover:bg-stone'

  const statusLabel = booked
    ? ', booked / unavailable'
    : checkoutOnly
      ? ', available for checkout only'
      : past
        ? ', past date'
        : ''
  const dayClasses = [dayButtonClassName, dayStyle, disabled && 'cursor-not-allowed']
    .filter(Boolean)
    .join(' ')

  return (
    <div className="relative flex h-10 items-center justify-center">
      {showBand && (
        <span aria-hidden="true" className={`absolute inset-y-0 ${bandSide} bg-sage-light`} />
      )}
      <button
        type="button"
        aria-disabled={disabled}
        aria-pressed={isStart || isEnd || inRange}
        aria-label={`${formatDay(date)}${statusLabel}`}
        title={
          booked ? 'Booked / unavailable' : checkoutOnly ? 'Available for checkout only' : undefined
        }
        onClick={() => onChoose(date)}
        className={dayClasses}
      >
        {day}
      </button>
    </div>
  )
}

import Card from '../../../components/card/Card'
import { formatNaira } from '../../../data/rooms'
import { CHECK_IN_TIME, CHECK_OUT_TIME, formatDay } from '../../../utils/dates'

/**
 * Renders the room, dates, guest count, and booking total.
 * @param {object} props Room, dates, guest count, and total amount.
 * @returns {JSX.Element} Rendered React element.
 */
export default function BookingSummary({ room, dates, guests, total }) {
  const stayDetails = [
    ['Check-in', dates.checkIn, CHECK_IN_TIME],
    ['Check-out', dates.checkOut, CHECK_OUT_TIME],
  ]

  return (
    <Card as="aside" variant="plain" className="h-fit p-6">
      <img src={room.image} alt="" className="h-48 w-full object-cover" />
      <h2 className="mt-5 font-display text-2xl">{room.name}</h2>
      <div className="mt-6 space-y-4 border-t border-black/10 pt-5 text-sm">
        {stayDetails.map(([label, date, time]) => (
          <div key={label}>
            <p className="text-[10px] uppercase tracking-[.16em] text-muted">{label}</p>
            <p className="mt-1 font-medium">{formatDay(date, { year: true })}</p>
            <p className="text-xs text-muted">{time}</p>
          </div>
        ))}
        <p className="flex justify-between">
          <span>Guests</span>
          <span>{guests}</span>
        </p>
        <p className="flex justify-between border-t border-black/10 pt-4 font-medium">
          <span>Total</span>
          <span>{formatNaira(total)}</span>
        </p>
      </div>
    </Card>
  )
}

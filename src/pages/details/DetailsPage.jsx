import DatePicker from '../../components/date-picker/DatePicker'
import { amenityGroups, formatNaira } from '../../data/rooms'
import { CHECK_IN_TIME, CHECK_OUT_TIME } from '../../utils/dates'

/**
 * Renders room information, date selection, and reservation actions.
 * @param {object} props Room, stay dates, guests, availability, and booking callbacks.
 * @returns {JSX.Element} Rendered React element.
 */
export default function DetailsPage({
  room,
  checkIn,
  checkOut,
  setCheckIn,
  setCheckOut,
  guests,
  setGuests,
  today,
  notice,
  onReserve,
  setView,
}) {
  const glance = [
    [`${room.guests} guests`, 'Maximum occupancy'],
    [`${room.beds} bed${room.beds > 1 ? 's' : ''}`, 'Sleeping space'],
    [`${room.baths} bathroom${room.baths > 1 ? 's' : ''}`, 'Private bathroom'],
  ]
  const goodToKnow = [
    ['Check-in', `From ${CHECK_IN_TIME}`],
    ['Check-out', `By ${CHECK_OUT_TIME}`],
    ['Arrival', 'Valid ID required for every adult guest'],
    ['House rules', 'No smoking indoors and no parties or events'],
  ]

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 lg:px-10">
      <button onClick={() => setView('stays')} className="mb-7 text-xs text-muted">
        &larr; All residences
      </button>
      <div className="grid gap-10 lg:grid-cols-[1.25fr_.75fr]">
        <section>
          <img
            src={room.image}
            alt={room.name}
            className="h-[300px] w-full rounded-2xl object-cover sm:h-[490px]"
          />
          <p className="mt-7 text-[10px] uppercase tracking-[.2em] text-muted-light">
            {room.type} / Apo, Abuja
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{room.name}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-copy">{room.description}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {glance.map(([title, label]) => (
              <div key={label} className="border-t border-black/10 pt-4">
                <p className="font-display text-xl">{title}</p>
                <p className="mt-1 text-xs text-muted">{label}</p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl">What this residence offers</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-3">
              {amenityGroups.map((group) => (
                <div key={group.title} className="border border-black/10 bg-white p-5">
                  <p className="text-[10px] uppercase tracking-[.16em] text-muted-light">
                    {group.title}
                  </p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span aria-hidden="true" className="text-brand">
                          &#10003;
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl">Good to know</h2>
            <dl className="mt-5 divide-y divide-black/10 border-y border-black/10 text-sm">
              {goodToKnow.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-4">
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <aside className="h-fit rounded-2xl border border-black/10 bg-white p-5 sm:p-7 lg:sticky lg:top-6">
          <p className="text-[10px] uppercase tracking-[.2em] text-muted-light">Your stay</p>
          <p className="mt-2">
            <span className="font-display text-3xl">{formatNaira(room.rate)}</span>
            <span className="text-xs text-muted"> / night</span>
          </p>
          <DatePicker
            roomId={room.id}
            checkIn={checkIn}
            checkOut={checkOut}
            setCheckIn={setCheckIn}
            setCheckOut={setCheckOut}
            today={today}
          />
          <label className="mt-5 block text-[9px] uppercase tracking-[.14em] text-muted">
            Guests
            <select
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className={`
            mt-2 block w-full border-b border-black/15 bg-transparent py-3
            text-sm normal-case tracking-normal
          `}
            >
              {Array.from({ length: room.guests }, (unusedValue, guestIndex) => guestIndex + 1).map(
                (count) => (
                  <option key={count} value={count}>
                    {count} guest{count > 1 ? 's' : ''}
                  </option>
                ),
              )}
            </select>
          </label>
          {notice && <p className="mt-4 text-xs text-red-700">{notice}</p>}
          <button
            onClick={onReserve}
            className={`
            mt-6 w-full rounded-full bg-brand px-6 py-4 text-xs text-white
            transition hover:bg-brand-dark
          `}
          >
            Reserve this residence &rarr;
          </button>
          <p className="mt-4 text-center text-xs text-muted">No payment is taken at this step.</p>
        </aside>
      </div>
    </main>
  )
}

import { useState } from 'react'
import { formatNaira, rooms } from '../../data/rooms'

/**
 * Renders the local booking overview and date-blocking controls.
 * @param {object} props Page navigation callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function AdminPage({ setView }) {
  const [bookings] = useState(() => JSON.parse(localStorage.getItem('aria-bookings') || '[]'))
  const [blockedRanges, setBlockedRanges] = useState(() =>
    JSON.parse(localStorage.getItem('aria-blocked') || '[]'),
  )
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0].id)
  const [blockedFrom, setBlockedFrom] = useState('')
  const [blockedUntil, setBlockedUntil] = useState('')

  function handleAddBlockedRange(event) {
    event.preventDefault()
    if (!blockedFrom || !blockedUntil || blockedUntil <= blockedFrom) return

    const nextBlockedRanges = [
      ...blockedRanges,
      { roomId: selectedRoomId, from: blockedFrom, to: blockedUntil },
    ]
    localStorage.setItem('aria-blocked', JSON.stringify(nextBlockedRanges))
    setBlockedRanges(nextBlockedRanges)
    setBlockedFrom('')
    setBlockedUntil('')
  }

  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-12 lg:px-10">
      <button onClick={() => setView('home')} className="mb-7 text-xs">
        &larr; Back to site
      </button>
      <h1 className="font-display text-5xl">Host dashboard</h1>
      <p className="mt-2 text-sm text-muted">Abuja &middot; This browser only</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['Bookings', bookings.length],
          [
            'Booked revenue',
            formatNaira(bookings.reduce((revenue, booking) => revenue + booking.total, 0)),
          ],
          ['Blocked dates', blockedRanges.length],
        ].map(([label, value]) => (
          <div key={label} className="border border-brand/15 bg-surface p-6">
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-3 font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_.65fr]">
        <section>
          <h2 className="font-display text-2xl">Bookings</h2>
          <div className="mt-4 space-y-3">
            {bookings.map((booking) => (
              <article
                key={booking.reference}
                className="border border-brand/15 bg-surface p-4 text-sm"
              >
                <strong>{booking.name}</strong> &middot;{' '}
                {rooms.find((residence) => residence.id === booking.roomId)?.name}
                <p className="mt-1 text-xs text-muted">
                  {booking.checkIn} &ndash; {booking.checkOut} &middot; {formatNaira(booking.total)}
                </p>
              </article>
            ))}
            {!bookings.length && (
              <p className="border border-brand/15 bg-surface p-5 text-sm">No bookings yet.</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">Block dates</h2>
          <form
            onSubmit={handleAddBlockedRange}
            className="mt-4 space-y-4 border border-brand/15 bg-surface p-5"
          >
            <select
              value={selectedRoomId}
              onChange={(event) => setSelectedRoomId(event.target.value)}
              className="w-full border-b py-3 text-sm"
            >
              {rooms.map((residence) => (
                <option key={residence.id} value={residence.id}>
                  {residence.name}
                </option>
              ))}
            </select>
            <input
              required
              type="date"
              value={blockedFrom}
              onChange={(event) => setBlockedFrom(event.target.value)}
              className="w-full border-b py-3 text-sm"
            />
            <input
              required
              type="date"
              value={blockedUntil}
              onChange={(event) => setBlockedUntil(event.target.value)}
              className="w-full border-b py-3 text-sm"
            />
            <button className="rounded-full bg-brand px-6 py-3 text-xs text-white">
              Block dates
            </button>
          </form>
          {blockedRanges.map((blockedRange) => (
            <p
              key={`${blockedRange.roomId}-${blockedRange.from}-${blockedRange.to}`}
              className="mt-3 text-xs"
            >
              {rooms.find((residence) => residence.id === blockedRange.roomId)?.name}:{' '}
              {blockedRange.from} &ndash; {blockedRange.to}
            </p>
          ))}
        </section>
      </div>
    </main>
  )
}

import FAQ from '../../components/faq/FAQ'
import { address, mapUrl, phone, whatsapp } from '../../data/contact'
import { houseRules } from '../../data/page-content'
import { formatNaira } from '../../data/rooms'
import { CHECK_IN_TIME, CHECK_OUT_TIME, formatDay } from '../../utils/dates'

/**
 * Renders a saved booking confirmation and guest information.
 * @param {object} props Saved booking, its room, and page navigation callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function ConfirmationPage({ booking, room, setView }) {
  const stay = [
    ['Check-in', booking.checkIn, CHECK_IN_TIME],
    ['Check-out', booking.checkOut, CHECK_OUT_TIME],
  ]

  return (
    <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
      <section className="mx-auto max-w-2xl text-center">
        <div
          className={`
            mx-auto grid h-14 w-14 place-items-center rounded-full bg-sage
            text-xl text-brand
          `}
        >
          &#10003;
        </div>
        <p className="mt-7 text-[10px] uppercase tracking-[.2em] text-muted-light">
          Booking confirmed
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Welcome to Aria Residence.</h1>
        <p className="mt-5 text-sm leading-7 text-copy">
          Thank you, {booking.name}. {room.name} is yours for your stay, and we can&rsquo;t wait to
          welcome you to Abuja.
        </p>
      </section>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_.8fr]">
        <section className="border border-brand/15 bg-surface p-6 sm:p-8">
          <p className="text-[9px] uppercase tracking-[.17em] text-muted">Booking reference</p>
          <p className="mt-1 font-display text-2xl">{booking.reference}</p>
          <div className="mt-6 space-y-5 border-t border-black/10 pt-5 text-sm">
            <p className="flex justify-between gap-4">
              <span>Residence</span>
              <span className="text-right">{room.name}</span>
            </p>
            <div className="grid gap-5 border-t border-black/10 pt-5 sm:grid-cols-2">
              {stay.map(([label, value, time]) => (
                <div key={label}>
                  <p className="text-[10px] uppercase tracking-[.16em] text-muted">{label}</p>
                  <p className="mt-2 font-display text-xl leading-snug">
                    {formatDay(value, { year: true })}
                  </p>
                  <p className="mt-1 text-xs text-muted">{time}</p>
                </div>
              ))}
            </div>
            <p className="flex justify-between border-t border-black/10 pt-5">
              <span>Guests</span>
              <span>{booking.guests}</span>
            </p>
            <p className="flex justify-between border-t border-black/10 pt-5 font-medium">
              <span>Total</span>
              <span>{formatNaira(booking.total)}</span>
            </p>
          </div>
        </section>

        <section className="border border-brand/15 bg-surface p-6 sm:p-8">
          <p className="text-[9px] uppercase tracking-[.17em] text-muted">Getting here</p>
          <h2 className="mt-2 font-display text-2xl">Directions</h2>
          <p className="mt-4 text-sm leading-6 text-copy">{address}</p>
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex rounded-full bg-brand px-6 py-4 text-xs text-white"
          >
            Get directions to Aria &rarr;
          </a>
          <div className="mt-6 flex flex-wrap gap-5 border-t border-black/10 pt-5 text-xs">
            <a href={`tel:${phone}`} className="border-b border-brand pb-1">
              Call the host
            </a>
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hello Aria Residence, my booking reference is ${booking.reference}.`)}`}
              target="_blank"
              rel="noreferrer"
              className="border-b border-brand pb-1"
            >
              WhatsApp the host
            </a>
          </div>
        </section>
      </div>

      <section className="mt-6 border border-brand/15 bg-surface p-6 sm:p-8">
        <p className="text-[9px] uppercase tracking-[.17em] text-muted">Before you arrive</p>
        <h2 className="mt-2 font-display text-2xl">House rules &amp; regulations</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-4 text-sm leading-6 text-copy md:grid-cols-2">
          {houseRules.map((rule) => (
            <li key={rule} className="flex gap-3">
              <span aria-hidden="true" className="text-brand">
                &bull;
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </section>

      <FAQ compact paid />
      <div className="mt-8 text-center">
        <button onClick={() => setView('home')} className="border-b border-brand pb-2 text-xs">
          Back to Aria Residence
        </button>
      </div>
    </main>
  )
}

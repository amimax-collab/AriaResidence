import { formatNaira } from '../../data/rooms'
import BookingSummary from './booking-summary/BookingSummary'
import ExtrasSelector from './extras-selector/ExtrasSelector'
import GuestDetails from './guest-details/GuestDetails'
import IdUpload from './id-upload/IdUpload'

/**
 * Combines guest details, ID upload, extras, and booking summary.
 * @param {object} props Room, dates, guest form, extras, ID file, total, and callbacks.
 * @returns {JSX.Element} Rendered React element.
 */
export default function CheckoutPage({
  room,
  dates,
  guests,
  form,
  setForm,
  extrasSelected,
  setExtrasSelected,
  idFile,
  setIdFile,
  notice,
  onSubmit,
  total,
  setView,
}) {
  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-10">
      <button type="button" onClick={() => setView('details')} className="mb-7 text-xs text-muted">
        &lt;- Back to apartment
      </button>
      <h1 className="font-display text-5xl">Complete your booking</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.3fr_.7fr]">
        <form onSubmit={onSubmit} className="space-y-8">
          <GuestDetails form={form} setForm={setForm} />
          <IdUpload form={form} setForm={setForm} idFile={idFile} setIdFile={setIdFile} />
          <ExtrasSelector selectedExtras={extrasSelected} setSelectedExtras={setExtrasSelected} />
          {notice && <p className="text-sm text-red-700">{notice}</p>}
          <button className="rounded-full bg-brand px-8 py-4 text-xs text-white">
            Confirm Booking &middot; {formatNaira(total)}
          </button>
        </form>
        <BookingSummary room={room} dates={dates} guests={guests} total={total} />
      </div>
    </main>
  )
}

import { formatNaira } from '../../data/rooms'

/**
 * Renders a residence card with details and booking actions.
 * @param {object} props Room data, card index, and details and booking callbacks.
 * @returns {JSX.Element} Rendered React element.
 */
export default function StayCard({ room, index, onDetails, onReserve }) {
  return (
    <article className="group overflow-hidden border border-brand/15 bg-surface pb-5">
      <button onClick={onDetails} className="relative block w-full overflow-hidden text-left">
        <img
          src={room.image}
          alt={room.name}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-[1.025]"
        />
        <span
          className={`
            absolute left-4 top-4 bg-brand px-3 py-2 text-[9px] uppercase
            tracking-[.14em] text-paper
          `}
        >
          0{index + 1} / Abuja stays
        </span>
      </button>
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <button onClick={onDetails} className="text-left">
          <p className="text-[9px] uppercase tracking-[.16em] text-brand">{room.type} · Abuja</p>
          <h3 className="mt-2 font-display text-xl tracking-[-.03em]">{room.name}</h3>
        </button>
        <p className="whitespace-nowrap text-right">
          <span className="font-display text-xl text-brand">{formatNaira(room.rate)}</span>
          <span className="block text-[10px] text-muted-light">per night</span>
        </p>
      </div>
      <p className="mt-2 px-5 text-xs text-muted">
        {room.guests} guests · {room.beds} bed{room.beds > 1 ? 's' : ''} · {room.baths} bath
        {room.baths > 1 ? 's' : ''}
      </p>
      <p className="mt-3 px-5 text-xs leading-5 text-copy">{room.note}</p>
      <button
        onClick={onReserve}
        className="mx-5 mt-5 border-b border-accent pb-2 text-xs text-brand"
      >
        View apartment &amp; reserve -&gt;
      </button>
    </article>
  )
}

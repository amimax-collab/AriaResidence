import { extras, formatNaira } from '../../../data/rooms'

/**
 * Renders optional extras and updates their selection.
 * @param {object} props Selected extras and their update callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function ExtrasSelector({ selectedExtras, setSelectedExtras }) {
  function toggleExtra(extraId) {
    setSelectedExtras((currentExtras) =>
      currentExtras.includes(extraId)
        ? currentExtras.filter((selectedId) => selectedId !== extraId)
        : [...currentExtras, extraId],
    )
  }

  return (
    <section>
      <h2 className="font-display text-2xl">Optional extras</h2>
      <div className="mt-4 space-y-3">
        {extras.map((extra) => (
          <label
            key={extra.id}
            className="flex cursor-pointer items-center justify-between border border-brand/15 bg-surface p-4"
          >
            <span className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selectedExtras.includes(extra.id)}
                onChange={() => toggleExtra(extra.id)}
              />
              {extra.name}
            </span>
            <span>{formatNaira(extra.rate)}</span>
          </label>
        ))}
      </div>
    </section>
  )
}

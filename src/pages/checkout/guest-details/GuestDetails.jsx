const guestFields = [
  ['name', 'Full name', 'text'],
  ['email', 'Email address', 'email'],
  ['phone', 'Phone number', 'tel'],
]

const inputClassName =
  'mt-2 block w-full border-b border-black/20 bg-transparent py-3 text-sm normal-case tracking-normal outline-none'

/**
 * Renders guest contact fields and updates their form values.
 * @param {object} props Guest form values and form update callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function GuestDetails({ form, setForm }) {
  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  return (
    <section>
      <h2 className="font-display text-2xl">Your details</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {guestFields.map(([name, label, type]) => (
          <label key={name} className="text-[10px] uppercase tracking-[.15em] text-muted">
            {label}
            <input
              required
              name={name}
              type={type}
              value={form[name]}
              onChange={updateField}
              className={inputClassName}
            />
          </label>
        ))}
      </div>
    </section>
  )
}

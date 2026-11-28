const inputClassName =
  'mt-2 block w-full border-b border-black/20 bg-transparent py-3 text-sm normal-case tracking-normal outline-none'

/**
 * Renders guest ID fields and the required file upload.
 * @param {object} props Guest form, selected ID file, and their update callbacks.
 * @returns {JSX.Element} Rendered React element.
 */
export default function IdUpload({ form, setForm, idFile, setIdFile }) {
  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function updateFile(event) {
    setIdFile(event.target.files?.[0] || null)
  }

  return (
    <section>
      <h2 className="font-display text-2xl">Guest identification</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-[10px] uppercase tracking-[.15em] text-muted">
          ID type
          <select
            name="idType"
            value={form.idType}
            onChange={updateField}
            className={inputClassName}
          >
            <option>National ID (NIN)</option>
            <option>International passport</option>
            <option>Driver's licence</option>
            <option>Voter's card</option>
          </select>
        </label>
        <label className="text-[10px] uppercase tracking-[.15em] text-muted">
          ID number
          <input
            required
            name="idNumber"
            value={form.idNumber}
            onChange={updateField}
            className={inputClassName}
          />
        </label>
      </div>
      <label className="mt-5 block cursor-pointer border border-dashed border-black/20 p-5 text-sm text-copy">
        {idFile ? idFile.name : 'Upload ID (JPG, PNG, WEBP or PDF; max 5 MB)'}
        <input
          required
          type="file"
          accept="image/jpeg,image/png,image/webp,application/pdf"
          className="mt-3 block text-xs"
          onChange={updateFile}
        />
      </label>
    </section>
  )
}

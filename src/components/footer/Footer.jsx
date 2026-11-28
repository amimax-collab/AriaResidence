import BrandMark from '../brand-mark/BrandMark'

/**
 * Renders the site footer and page navigation links.
 * @param {object} props Page navigation callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function Footer({ setView }) {
  return (
    <footer className="bg-brand px-5 py-10 text-white">
      <div
        className={`
            mx-auto flex max-w-7xl flex-col gap-7 sm:flex-row sm:items-end
            sm:justify-between lg:px-5
          `}
      >
        <div className="flex items-center gap-4">
          <BrandMark className="h-14 w-14 shrink-0" />
          <div>
            <span className="font-display text-xl uppercase tracking-[.14em] text-paper">
              The Aria Residence
            </span>
            <p className="mt-2 text-[10px] uppercase tracking-[.2em] text-paper/65">
              Abuja, Nigeria
            </p>
          </div>
        </div>
        <div className="flex gap-6 text-xs text-white/75">
          <button onClick={() => setView('stays')}>Residences</button>
          <button onClick={() => setView('about')}>Our story</button>
          <button onClick={() => setView('contact')}>Contact</button>
          <button onClick={() => setView('admin')}>Host dashboard</button>
        </div>
        <p className="text-[10px] text-white/45">Aria Residence · Abuja, Nigeria</p>
      </div>
    </footer>
  )
}

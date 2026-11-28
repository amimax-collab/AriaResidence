import { useState } from 'react'
import BrandMark from '../brand-mark/BrandMark'

/**
 * Renders site navigation for the active page.
 * @param {object} props Current view and page navigation callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function Header({ view, setView }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['home', 'The stay'],
    ['stays', 'Residences'],
    ['about', 'Our story'],
    ['contact', 'Contact'],
  ]
  return (
    <header className="relative z-20 border-b border-brand/15 bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <button
          onClick={() => setView('home')}
          className="flex items-center gap-3 text-left leading-none"
          aria-label="Aria Residence home"
        >
          <BrandMark className="h-12 w-12 shrink-0" />
          <span className="flex flex-col gap-1">
            <span className="text-[9px] font-medium uppercase tracking-[.24em] text-brand">
              The Aria
            </span>
            <span className="font-display text-lg uppercase tracking-[.12em] text-ink">
              Residence
            </span>
          </span>
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full border border-brand/25 px-4 py-2 text-xs text-brand md:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          className={`${menuOpen ? 'absolute left-0 right-0 top-full flex flex-col gap-5 border-b border-brand/15 bg-paper p-6' : 'hidden'} items-center gap-9 text-[11px] uppercase tracking-[.12em] md:flex`}
        >
          {links.map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                setView(id)
                setMenuOpen(false)
              }}
              aria-current={view === id ? 'page' : undefined}
              className={view === id ? 'text-brand' : 'text-muted transition hover:text-brand'}
            >
              {label}
            </button>
          ))}
        </nav>
        <button
          onClick={() => setView('stays')}
          className={`
            hidden rounded-full bg-brand px-6 py-3 text-xs text-paper
            transition hover:bg-brand-dark md:block
          `}
        >
          Find your stay <span className="ml-3">-&gt;</span>
        </button>
      </div>
    </header>
  )
}

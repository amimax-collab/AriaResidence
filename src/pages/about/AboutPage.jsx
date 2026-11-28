import { rooms } from '../../data/rooms'
import { aboutSteps, aboutValues } from '../../data/page-content'
import Card from '../../components/card/Card'
import SectionLabel from '../../components/section-label/SectionLabel'
import { CHECK_IN_TIME, CHECK_OUT_TIME } from '../../utils/dates'

/**
 * Renders the residence story, values, and booking steps.
 * @param {object} props Page navigation callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function AboutPage({ setView }) {
  const facts = [
    [String(rooms.length), 'Private residences'],
    ['Apo', 'Abuja, Nigeria'],
    [CHECK_IN_TIME, 'Check-in from'],
    [CHECK_OUT_TIME, 'Check-out by'],
  ]
  return (
    <main className="mx-auto max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
      <section className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
        <div>
          <SectionLabel>Our story</SectionLabel>
          <h1 className="mt-3 font-display text-5xl leading-tight sm:text-6xl">
            A softer landing in Abuja.
          </h1>
        </div>
        <p className="max-w-2xl text-base leading-8 text-copy">
          Aria Residence is a collection of private stays in Apo, created for travellers who want
          the ease of a home and the care of a thoughtful host. Whether you are here for work,
          family, or a few days to reset, we want the space to feel calm from the moment you arrive.
        </p>
      </section>

      <section className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 text-sm leading-7 text-copy">
          <h2 className="font-display text-3xl text-ink">Why we started</h2>
          <p>
            Abuja is a city people visit for work, for family and for celebrations, and too often
            the place they stay feels like an afterthought. We wanted to offer something better: a
            private residence that feels settled from the first minute, without the noise and
            distance of a hotel.
          </p>
          <p>
            Every Aria residence is set up so you can live the way you normally do. Cook a meal,
            take a call at a proper desk, stream something in the evening, and sleep well. When you
            need a hand, a real person is there to help.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-px bg-black/10 self-start">
          {facts.map(([value, label]) => (
            <Card key={label} variant="plain" className="p-6">
              <dt className="text-[10px] uppercase tracking-[.16em] text-muted-light">{label}</dt>
              <dd className="mt-3 font-display text-3xl">{value}</dd>
            </Card>
          ))}
        </dl>
      </section>

      <section className="mt-14 grid gap-px bg-black/10 sm:grid-cols-3">
        {aboutValues.map(([title, text]) => (
          <article key={title} className="bg-paper p-7 sm:p-9">
            <h2 className="font-display text-2xl">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-copy">{text}</p>
          </article>
        ))}
      </section>

      <section className="mt-14">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">Your stay, step by step.</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {aboutSteps.map(([number, title, text]) => (
            <div key={number} className="border-t border-black/15 pt-5">
              <p className="text-[10px] tracking-[.18em] text-muted-light">{number}</p>
              <h3 className="mt-3 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-copy">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        className={`
            mt-14 flex flex-col justify-between gap-6 bg-brand p-8
            text-white sm:flex-row sm:items-center sm:p-12
          `}
      >
        <div>
          <p className="text-[10px] uppercase tracking-[.2em] text-white/60">Apo, Abuja</p>
          <h2 className="mt-3 font-display text-3xl">Make room for your stay.</h2>
        </div>
        <button
          onClick={() => setView('stays')}
          className="w-fit rounded-full bg-white px-7 py-4 text-xs text-brand"
        >
          Explore residences &rarr;
        </button>
      </section>
    </main>
  )
}

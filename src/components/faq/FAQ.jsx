import { confirmedFaq, generalFaq } from '../../data/page-content'
import SectionLabel from '../section-label/SectionLabel'

/**
 * Renders general or post-booking questions.
 * @param {object} props Optional compact and paid display flags.
 * @returns {JSX.Element} Rendered React element.
 */
export default function FAQ({ compact = false, paid = false }) {
  const items = paid ? confirmedFaq : generalFaq
  return (
    <section className={compact ? 'mt-10' : 'bg-paper px-5 py-16 sm:py-20'}>
      <div className={compact ? '' : 'mx-auto max-w-4xl'}>
        <SectionLabel>A few helpful details</SectionLabel>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">Frequently asked questions</h2>
        <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
          {items.map(([question, answer]) => (
            <details key={question} className="group py-4">
              <summary
                className={`
            flex cursor-pointer list-none items-center justify-between gap-4
            text-sm font-medium marker:hidden
          `}
              >
                {question}
                <span className="text-lg text-muted-light transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-2xl pt-3 text-sm leading-6 text-copy">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

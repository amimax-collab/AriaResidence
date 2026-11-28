import { address, mapUrl, phone, whatsapp } from '../../data/contact'

/**
 * Renders contact information and the guest enquiry form.
 * @param {object} props Form submission state and update callback.
 * @returns {JSX.Element} Rendered React element.
 */
export default function ContactPage({ sent, setSent }) {
  function sendMessage(event) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const message = `Hello Aria Residence, my name is ${values.get('name')}. Email: ${values.get('email')}. ${values.get('message')}`
    window.open(
      `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer',
    )
    setSent(true)
  }

  const email = import.meta.env.VITE_CONTACT_EMAIL
  const instagram = import.meta.env.VITE_INSTAGRAM_URL

  return (
    <main className="mx-auto min-h-[65vh] max-w-7xl px-5 py-14 lg:px-10 lg:py-20">
      <p className="text-[10px] uppercase tracking-[.2em] text-muted-light">We're right here</p>
      <h1 className="mt-3 max-w-3xl font-display text-5xl leading-tight sm:text-6xl">
        Let's talk about your stay.
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-copy">
        Ask about dates, arrival details, or anything that would make your time in Abuja easier. Our
        host team is ready to help.
      </p>
      <div className="mt-10 grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
        <section className="space-y-4">
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="block border border-brand/15 bg-surface p-6 transition hover:border-accent"
          >
            <p className="text-[9px] uppercase tracking-[.17em] text-muted-light">Visit</p>
            <p className="mt-3 max-w-sm text-sm leading-6">{address}</p>
            <span className="mt-4 inline-block border-b border-brand pb-1 text-xs">
              Get directions &rarr;
            </span>
          </a>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href={`tel:${phone}`} className="border border-brand/15 bg-surface p-5">
              <p className="text-[9px] uppercase tracking-[.17em] text-muted-light">Call us</p>
              <p className="mt-2 text-sm">{phone}</p>
            </a>
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="border border-brand/15 bg-surface p-5"
            >
              <p className="text-[9px] uppercase tracking-[.17em] text-muted-light">WhatsApp</p>
              <p className="mt-2 text-sm">Message Aria Residence</p>
            </a>
            <div className="border border-brand/15 bg-surface p-5">
              <p className="text-[9px] uppercase tracking-[.17em] text-muted-light">Email</p>
              {email ? (
                <a className="mt-2 block text-sm underline" href={`mailto:${email}`}>
                  {email}
                </a>
              ) : (
                <p className="mt-2 text-sm text-muted">Email details coming soon</p>
              )}
            </div>
            <div className="border border-brand/15 bg-surface p-5">
              <p className="text-[9px] uppercase tracking-[.17em] text-muted-light">Instagram</p>
              {instagram ? (
                <a
                  className="mt-2 block text-sm underline"
                  href={instagram}
                  target="_blank"
                  rel="noreferrer"
                >
                  Follow Aria Residence
                </a>
              ) : (
                <p className="mt-2 text-sm text-muted">Instagram link coming soon</p>
              )}
            </div>
          </div>
        </section>
        <form onSubmit={sendMessage} className="border border-brand/15 bg-surface p-6 sm:p-8">
          <p className="text-[10px] uppercase tracking-[.18em] text-muted-light">Send an enquiry</p>
          <h2 className="mt-2 font-display text-3xl">How can we help?</h2>
          {sent && (
            <p role="status" className="mt-4 bg-sage-light p-3 text-xs">
              Your message is ready in WhatsApp. Tap send there to reach our host.
            </p>
          )}
          <label className="mt-6 block text-[9px] uppercase tracking-[.15em]">
            Your name
            <input
              required
              name="name"
              autoComplete="name"
              className={`
            mt-2 block w-full border-b border-black/20 py-3 text-sm normal-case
            tracking-normal outline-none
          `}
            />
          </label>
          <label className="mt-5 block text-[9px] uppercase tracking-[.15em]">
            Email address
            <input
              required
              name="email"
              type="email"
              autoComplete="email"
              className={`
            mt-2 block w-full border-b border-black/20 py-3 text-sm normal-case
            tracking-normal outline-none
          `}
            />
          </label>
          <label className="mt-5 block text-[9px] uppercase tracking-[.15em]">
            Your message
            <textarea
              required
              name="message"
              rows="4"
              className={`
            mt-2 block w-full resize-y border-b border-black/20 py-3 text-sm
            normal-case tracking-normal outline-none
          `}
            />
          </label>
          <button className="mt-7 rounded-full bg-brand px-7 py-4 text-xs text-white">
            Continue in WhatsApp &rarr;
          </button>
        </form>
      </div>
    </main>
  )
}

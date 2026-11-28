const message = encodeURIComponent(
  'Hello Aria Residence, I found your homepage and would like to know more ' +
    'about your residences and booking.',
)
const whatsappNumber = '2349026851735'

/**
 * Renders a floating Aria Residence WhatsApp link.
 * Takes no arguments.
 * @returns {JSX.Element} Rendered React element.
 */
export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Message Aria Residence on WhatsApp"
      className={`
            fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center
            justify-center rounded-full bg-[#25D366] text-white shadow-lg
            transition duration-300 hover:-translate-y-1 hover:bg-[#1fb957]
          `}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-8 w-8 fill-current">
        <path d="M20 3.9A10 10 0 0 0 3.7 18L2 22l4.2-1.1A10 10 0 1 0 20 3.9Zm-8 16.2a8 8 0 0 1-4.1-1.1l-.3-.2-2.5.7.7-2.4-.2-.3A8 8 0 1 1 12 20.1Z" />
        <path d="M8.2 7.5c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4s-.9.9-.9 2.1 1 2.4 1.1 2.6 2 3.2 5 4.4c2.5 1 3 .8 3.5.8s1.6-.7 1.8-1.4.2-1.3.1-1.4-.3-.2-.6-.4l-1.9-.9c-.3-.1-.5-.2-.7.2s-.8.9-.9 1-.3.1-.6 0a8 8 0 0 1-2.8-1.8 8 8 0 0 1-2-2.4c-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6s0-.4 0-.6Z" />
      </svg>
    </a>
  )
}

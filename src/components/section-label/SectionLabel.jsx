const labelClassName = 'text-[10px] uppercase tracking-[.2em] text-muted-light'

/**
 * Renders a small uppercase label above a section.
 * @param {object} props Label children and optional class name.
 * @returns {JSX.Element} Rendered React element.
 */
export default function SectionLabel({ children, className = '' }) {
  return <p className={`${labelClassName} ${className}`.trim()}>{children}</p>
}

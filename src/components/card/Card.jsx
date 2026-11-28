const cardVariants = {
  default: 'rounded-2xl border border-brand/15 bg-surface',
  plain: 'border-0 bg-surface',
}

/**
 * Renders children inside a standard or plain card.
 * @param {object} props Card element, variant, class name, children, and forwarded element props.
 * @returns {JSX.Element} Rendered React element.
 */
export default function Card({
  as: Element = 'div',
  variant = 'default',
  className = '',
  children,
  ...props
}) {
  return (
    <Element className={`${cardVariants[variant]} ${className}`.trim()} {...props}>
      {children}
    </Element>
  )
}

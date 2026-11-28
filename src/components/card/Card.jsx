const cardVariants = {
  default: 'rounded-2xl border border-black/10 bg-white',
  plain: 'border-0 bg-white',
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

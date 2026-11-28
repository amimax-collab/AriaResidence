import { useEffect, useRef, useState } from 'react'

/**
 * Reveals its children as the element enters the viewport.
 * @param {object} props Children, optional class name, and animation delay.
 * @returns {JSX.Element} Rendered React element.
 */
export default function Reveal({ children, className = '', delay = 0 }) {
  const element = useRef(null)
  const [visible, setVisible] = useState(
    () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window),
  )

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return undefined
    }
    const observer = new IntersectionObserver(
      ([intersectionEntry]) => {
        if (intersectionEntry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    if (element.current) observer.observe(element.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={element}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition duration-700 ease-out motion-reduce:transition-none ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
    >
      {children}
    </div>
  )
}

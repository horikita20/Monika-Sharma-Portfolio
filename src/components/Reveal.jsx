import { useState } from 'react'
import { useReveal } from './useReveal'

export default function Reveal({
  as: Element = 'div',
  className = '',
  threshold = 0.15,
  children,
  ...props
}) {
  const [element, setElement] = useState(null)
  const revealClass = useReveal(element, threshold)

  return (
    <Element
      {...props}
      ref={setElement}
      className={`${className} ${revealClass}`.trim()}
    >
      {children}
    </Element>
  )
}

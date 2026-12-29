import { useEffect, useState } from 'react'

export function useReveal(element, threshold = 0.15) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!element) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true)
        })
      },
      { threshold },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [element, threshold])

  return `reveal${visible ? ' visible' : ''}`
}

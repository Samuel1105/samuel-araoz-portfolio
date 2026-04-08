import { useState, useEffect, useRef } from 'react'

/**
 * Hook que detecta cuando un elemento entra en el viewport
 * y activa la animación de reveal.
 *
 * @param {number} delay - Retraso en ms antes de activar (útil para stagger)
 * @returns {[ref, boolean]} - ref para el elemento y estado visible
 */
export default function useReveal(delay = 0) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return [ref, visible]
}

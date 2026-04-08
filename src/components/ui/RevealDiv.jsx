import useReveal from '../../hooks/useReveal'

/**
 * Wrapper que aplica animación de fade-up cuando entra en el viewport.
 * Usa el hook useReveal internamente para no violar reglas de hooks
 * cuando se usa dentro de .map().
 */
export default function RevealDiv({ delay = 0, style, children, className = '' }) {
  const [ref, visible] = useReveal(delay)

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? 'in' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  )
}

/**
 * Wrapper base de cada página.
 * paddingTop: 120px para dejar espacio al navbar fijo.
 */
export default function SectionWrapper({ id, bg, children }) {
  return (
    <section
      id={id}
      className="section-wrap"
      style={{ background: bg || 'transparent', padding: '120px 0 100px' }}
    >
      <div
        className="section-inner"
        style={{ maxWidth: 1100, margin: '0 auto', padding: '0 64px' }}
      >
        {children}
      </div>
    </section>
  )
}

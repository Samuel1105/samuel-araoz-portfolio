/**
 * Label decorativo de sección.
 * Ejemplo: "01 ─── Sobre mí"
 */
export default function SectionLabel({ number, text }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
      <span
        className="syne"
        style={{ color: '#f97316', fontSize: 11, fontWeight: 700, letterSpacing: '.15em' }}
      >
        {number}
      </span>
      <div style={{ width: 24, height: 1, background: '#f97316' }} />
      <span style={{ color: '#8a8a8a', fontSize: 10, letterSpacing: '.15em', textTransform: 'uppercase', fontWeight: 500 }}>
        {text}
      </span>
    </div>
  )
}

import RevealDiv from '../ui/RevealDiv'

export default function ExpCard({ exp, index }) {
  return (
    <RevealDiv delay={index * 130} style={{ marginBottom: 64, position: 'relative' }}>

      {/* Punto del timeline */}
      <div
        style={{
          position: 'absolute', left: -44, top: 10,
          width: 16, height: 16, borderRadius: '50%',
          background: exp.current ? '#f97316' : '#1e1e1e',
          border: `2px solid ${exp.current ? '#f97316' : '#333'}`,
        }}
        className={exp.current ? 'pulse-orange' : ''}
      />

      {/* Header: rol + fecha en la misma fila */}
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', gap: 24, marginBottom: 12, flexWrap: 'wrap',
      }}>
        <div>
          <h3 className="syne" style={{ fontSize: 19, fontWeight: 700, color: '#fff', marginBottom: 8 }}>
            {exp.role}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: '#f97316', fontSize: 14, fontWeight: 600 }}>{exp.company}</span>
            {exp.current && (
              <span style={{
                background: 'rgba(249,115,22,.12)', color: '#f97316',
                fontSize: 10, padding: '3px 9px', borderRadius: 4,
                fontWeight: 700, letterSpacing: '.06em', border: '1px solid rgba(249,115,22,.2)',
              }}>
                ACTUAL
              </span>
            )}
          </div>
        </div>

        {/* FECHA — ahora bien visible */}
        <span style={{
          fontSize: 13,
          color: '#888',              /* antes era #3a3a3a, casi invisible */
          fontWeight: 500,
          whiteSpace: 'nowrap',
          background: '#141414',
          border: '1px solid #222',
          borderRadius: 6,
          padding: '4px 12px',
        }}>
          {exp.period}
        </span>
      </div>

      {/* Bullets */}
      <ul style={{ listStyle: 'none', padding: 0, marginTop: 16 }}>
        {exp.bullets.map((bullet, j) => (
          <li key={j} style={{
            display: 'flex', gap: 12, marginBottom: 11,
            color: '#666', fontSize: 15, lineHeight: 1.8,
          }}>
            <span style={{ color: '#f97316', flexShrink: 0, marginTop: 4, fontSize: 12 }}>›</span>
            {bullet}
          </li>
        ))}
      </ul>
    </RevealDiv>
  )
}

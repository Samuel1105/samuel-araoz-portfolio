import RevealDiv from '../ui/RevealDiv'

export default function ProjectCard({ project, index }) {
  // Color de categoría
  const catColor = {
    'ERP / Odoo':    '#f97316',
    'Full Stack':    '#3b82f6',
    'Frontend':      '#8b5cf6',
    'Automatización':'#10b981',
    'DevOps':        '#06b6d4',
    'IA / ML':       '#f59e0b',
    'Videojuego':    '#ec4899',
    'Desktop':       '#6b7280',
  }[project.category] || '#f97316'

  return (
    <RevealDiv
      delay={index * 45}
      className="project-card"
      style={{ padding: 26, display: 'flex', flexDirection: 'column', borderTop: `3px solid ${catColor}` }}
    >

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 20 }}>{project.flag}</span>
          <h3 className="syne" style={{ fontSize: 14, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
            {project.name}
          </h3>
        </div>

        {/* FECHA — visible con fondo y color adecuado */}
        <span style={{
          fontSize: 11,
          color: '#aaa',
          fontWeight: 500,
          whiteSpace: 'nowrap',
          background: '#1a1a1a',
          border: '1px solid #333',
          borderRadius: 5,
          padding: '3px 10px',
          flexShrink: 0,
          marginLeft: 8,
        }}>
          {project.period}
        </span>
      </div>

      {/* Categoría + Rol */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: catColor, flexShrink: 0 }} />
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '.06em',
          color: catColor, textTransform: 'uppercase',
        }}>
          {project.category}
        </span>
        <span style={{ color: '#3a3a3a', fontSize: 10 }}>·</span>
        <span style={{ fontSize: 11, color: '#8a8a8a' }}>{project.role}</span>
      </div>

      {/* Descripción */}
      <p style={{ fontSize: 13, color: '#a3a3a3', lineHeight: 1.8, flex: 1, marginBottom: 18 }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.tags.map(tag => (
          <span key={tag} className="skill-tag">{tag}</span>
        ))}
      </div>
    </RevealDiv>
  )
}

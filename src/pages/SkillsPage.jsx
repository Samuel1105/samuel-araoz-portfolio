import SectionWrapper  from '../components/ui/SectionWrapper'
import SectionLabel    from '../components/ui/SectionLabel'
import RevealDiv       from '../components/ui/RevealDiv'
import skills          from '../data/skills.json'
import certifications  from '../data/certifications.json'

export default function SkillsPage() {
  return (
    <SectionWrapper id="skills">
      {/* Habilidades */}
      <RevealDiv>
        <SectionLabel number="04" text="Habilidades" />
        <h2 className="syne" style={{ fontSize: 'clamp(30px,4.5vw,52px)', fontWeight: 800, marginTop: 8, marginBottom: 60 }}>
          Stack Tecnológico
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {skills.map(({ category, items }) => (
            <div key={category}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
                <span style={{
                  color: '#f97316', fontSize: 10, fontWeight: 700,
                  letterSpacing: '.14em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                }}>
                  {category}
                </span>
                <div style={{ flex: 1, height: 1, background: '#181818' }} />
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealDiv>

      {/* Separador */}
      <div style={{ height: 1, background: '#141414', margin: '80px 0' }} />

      {/* Certificaciones */}
      <RevealDiv>
        <SectionLabel number="05" text="Certificaciones" />
        <h2 className="syne" style={{ fontSize: 'clamp(26px,3.5vw,42px)', fontWeight: 800, marginTop: 8, marginBottom: 44 }}>
          Formación Continua
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 18,
        }}>
          {certifications.map((cert) => (
            <div
              key={cert.id}
              style={{
                padding: '24px 26px', background: '#111', borderRadius: 14,
                border: '1px solid #1c1c1c', display: 'flex', alignItems: 'flex-start', gap: 18,
                transition: 'border-color .2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#2a2a2a'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1c1c1c'}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12,
                background: 'rgba(249,115,22,.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, fontSize: 20,
              }}>
                {cert.icon}
              </div>
              <div>
                <div style={{ fontSize: 14, color: '#ddd', fontWeight: 500, lineHeight: 1.5, marginBottom: 7 }}>
                  {cert.name}
                </div>
                <div style={{ fontSize: 12, color: '#f97316', fontWeight: 600 }}>{cert.issuer}</div>
              </div>
            </div>
          ))}
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}

import RevealDiv      from './ui/RevealDiv'
import SectionLabel   from './ui/SectionLabel'
import SectionWrapper from './ui/SectionWrapper'
import certifications from '../data/certifications.json'

/**
 * Sección de Certificaciones.
 * Para agregar una cert nueva: añadir objeto en certifications.json.
 * Campos: id, name, issuer, icon (emoji), url (opcional).
 */
export default function Certifications() {
  return (
    <SectionWrapper id="certifications" bg="#0c0c0c">
      <RevealDiv>
        <SectionLabel number="05" text="Certificaciones" />
        <h2
          className="syne"
          style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, marginBottom: 44 }}
        >
          Formación Continua
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: 16,
        }}>
          {certifications.map((cert) => (
            <div
              key={cert.id}
              style={{
                padding: '22px 24px',
                background: '#111',
                borderRadius: 12,
                border: '1px solid #1c1c1c',
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                transition: 'border-color .2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#2a2a2a'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1c1c1c'}
            >
              {/* Ícono */}
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: 'rgba(249,115,22,.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, fontSize: 18,
              }}>
                {cert.icon}
              </div>

              {/* Texto */}
              <div>
                <div style={{
                  fontSize: 13, color: '#ddd', fontWeight: 500,
                  lineHeight: 1.45, marginBottom: 6,
                }}>
                  {cert.name}
                </div>
                <div style={{ fontSize: 11, color: '#f97316', fontWeight: 600 }}>
                  {cert.issuer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}

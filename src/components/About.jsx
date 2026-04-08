import RevealDiv     from './ui/RevealDiv'
import SectionLabel  from './ui/SectionLabel'
import SectionWrapper from './ui/SectionWrapper'
import personal      from '../data/personal.json'

/**
 * Sección "Sobre mí".
 * Bios e info vienen de personal.json → bio, bio2, info[].
 * Para agregar un dato nuevo: añadir objeto en personal.json → info[].
 */
export default function About() {
  const { bio, bio2, info } = personal

  return (
    <SectionWrapper id="about" bg="#0c0c0c">
      <RevealDiv>
        <SectionLabel number="01" text="Sobre mí" />

        <div
          className="about-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }}
        >
          {/* Texto */}
          <div>
            <h2
              className="syne"
              style={{ fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 26 }}
            >
              Construyo soluciones<br />
              <span style={{ color: '#f97316' }}>que escalan</span>
            </h2>
            <p style={{ color: '#777', lineHeight: 1.9, marginBottom: 18, fontSize: 15 }}>{bio}</p>
            <p style={{ color: '#777', lineHeight: 1.9, fontSize: 15 }}>{bio2}</p>
          </div>

          {/* Info cards — vienen de personal.json → info[] */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {info.map(({ icon, label, value }) => (
              <div
                key={label}
                className="info-card"
                style={{
                  display: 'flex', alignItems: 'center', gap: 16,
                  padding: '13px 18px', background: '#111', borderRadius: 10,
                  border: '1px solid #1c1c1c',
                }}
              >
                <span style={{ fontSize: 15 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 10, color: '#444', textTransform: 'uppercase', letterSpacing: '.1em' }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 13, color: '#ccc', fontWeight: 500, marginTop: 2 }}>
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}

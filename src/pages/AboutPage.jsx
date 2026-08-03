import SectionWrapper from '../components/ui/SectionWrapper'
import SectionLabel   from '../components/ui/SectionLabel'
import RevealDiv      from '../components/ui/RevealDiv'
import personal       from '../data/personal.json'

export default function AboutPage() {
  const { bio, bio2, info } = personal

  return (
    <SectionWrapper id="about">
      <RevealDiv>
        <SectionLabel number="01" text="Sobre mí" />

        <div
          className="about-grid"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start', marginTop: 8 }}
        >
          {/* Texto */}
          <div>
            <h2
              className="syne"
              style={{ fontSize: 'clamp(30px,4vw,50px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 32 }}
            >
              Construyo soluciones<br />
              <span style={{ color: '#f97316' }}>que escalan</span>
            </h2>
            <p style={{ color: '#b0b0b0', lineHeight: 2, marginBottom: 22, fontSize: 16 }}>{bio}</p>
            <p style={{ color: '#b0b0b0', lineHeight: 2, fontSize: 16 }}>{bio2}</p>

            {/* Educación */}
            <div style={{
              marginTop: 48, padding: '28px 28px', background: '#0f0f0f',
              borderRadius: 14, border: '1px solid #2c2c2c',
            }}>
              <div style={{ fontSize: 10, color: '#f97316', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 700 }}>
                Educación
              </div>
              <div style={{ color: '#ddd', fontWeight: 600, fontSize: 15 }}>Ingeniería en Sistemas Informáticos</div>
              <div style={{ color: '#9a9a9a', fontSize: 13, marginTop: 4 }}>Universidad del Valle · Bolivia · 2021 – 2025</div>
            </div>

            {/* Idiomas */}
            <div style={{ marginTop: 16, padding: '28px 28px', background: '#0f0f0f', borderRadius: 14, border: '1px solid #2c2c2c' }}>
              <div style={{ fontSize: 10, color: '#f97316', letterSpacing: '.15em', textTransform: 'uppercase', marginBottom: 14, fontWeight: 700 }}>
                Idiomas
              </div>
              <div style={{ display: 'flex', gap: 24 }}>
                {[['🇪🇸', 'Español', 'Nativo'], ['🇺🇸', 'Inglés', 'Básico']].map(([flag, lang, level]) => (
                  <div key={lang} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{flag}</span>
                    <div>
                      <div style={{ color: '#ccc', fontSize: 13, fontWeight: 500 }}>{lang}</div>
                      <div style={{ color: '#8a8a8a', fontSize: 11 }}>{level}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {info.map(({ icon, label, value }) => (
              <div
                key={label}
                className="info-card"
                style={{
                  display: 'flex', alignItems: 'center', gap: 18,
                  padding: '16px 22px', background: '#111', borderRadius: 12,
                  border: '1px solid #2a2a2a',
                }}
              >
                <span style={{ fontSize: 18 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 10, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '.1em' }}>{label}</div>
                  <div style={{ fontSize: 14, color: '#ccc', fontWeight: 500, marginTop: 3 }}>{value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}

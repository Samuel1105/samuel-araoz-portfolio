import RevealDiv      from './ui/RevealDiv'
import SectionLabel   from './ui/SectionLabel'
import SectionWrapper from './ui/SectionWrapper'
import skills         from '../data/skills.json'

/**
 * Sección de Habilidades.
 * Para agregar una categoría nueva: añadir objeto en skills.json → { category, items[] }.
 * Para agregar una skill a una categoría existente: añadir string al array items[].
 */
export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <RevealDiv>
        <SectionLabel number="04" text="Habilidades" />
        <h2
          className="syne"
          style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, marginBottom: 52 }}
        >
          Stack Tecnológico
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          {skills.map(({ category, items }) => (
            <div key={category}>

              {/* Separador con nombre de categoría */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
                <span style={{
                  color: '#f97316', fontSize: 10, fontWeight: 700,
                  letterSpacing: '.12em', textTransform: 'uppercase', whiteSpace: 'nowrap',
                }}>
                  {category}
                </span>
                <div style={{ flex: 1, height: 1, background: '#181818' }} />
              </div>

              {/* Tags de habilidades */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RevealDiv>
    </SectionWrapper>
  )
}

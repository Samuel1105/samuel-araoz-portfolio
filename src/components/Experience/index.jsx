import RevealDiv      from '../ui/RevealDiv'
import SectionLabel   from '../ui/SectionLabel'
import SectionWrapper from '../ui/SectionWrapper'
import ExpCard        from './ExpCard'
import experience     from '../../data/experience.json'

/**
 * Sección de Experiencia Laboral.
 * Para agregar un trabajo nuevo: añadir objeto en experience.json.
 * No hay que tocar este componente.
 */
export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <RevealDiv style={{ marginBottom: 56 }}>
        <SectionLabel number="02" text="Experiencia Laboral" />
        <h2
          className="syne"
          style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800 }}
        >
          Trayectoria Profesional
        </h2>
      </RevealDiv>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 32, borderLeft: '1px solid #181818' }}>
        {experience.map((exp, i) => (
          <ExpCard key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

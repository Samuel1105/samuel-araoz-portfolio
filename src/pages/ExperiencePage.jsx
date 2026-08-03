import SectionWrapper from '../components/ui/SectionWrapper'
import SectionLabel   from '../components/ui/SectionLabel'
import RevealDiv      from '../components/ui/RevealDiv'
import ExpCard        from '../components/Experience/ExpCard'
import experience     from '../data/experience.json'

export default function ExperiencePage() {
  return (
    <SectionWrapper id="experience">
      <RevealDiv style={{ marginBottom: 72 }}>
        <SectionLabel number="02" text="Experiencia Laboral" />
        <h2 className="syne" style={{ fontSize: 'clamp(30px,4.5vw,52px)', fontWeight: 800, marginTop: 8 }}>
          Trayectoria Profesional
        </h2>
      </RevealDiv>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 36, borderLeft: '1px solid #282828' }}>
        {experience.map((exp, i) => (
          <ExpCard key={exp.id} exp={exp} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

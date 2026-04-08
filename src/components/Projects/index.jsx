import RevealDiv      from '../ui/RevealDiv'
import SectionLabel   from '../ui/SectionLabel'
import SectionWrapper from '../ui/SectionWrapper'
import ProjectCard    from './ProjectCard'
import projects       from '../../data/projects.json'

/**
 * Sección de Proyectos.
 * Para agregar un proyecto nuevo: añadir objeto en projects.json.
 * El grid se adapta automáticamente con auto-fill.
 */
export default function Projects() {
  return (
    <SectionWrapper id="projects" bg="#090909">
      <RevealDiv style={{ marginBottom: 48 }}>
        <SectionLabel number="03" text="Proyectos" />
        <h2
          className="syne"
          style={{ fontSize: 'clamp(28px,4vw,44px)', fontWeight: 800, marginBottom: 10 }}
        >
          Lo que he construido
        </h2>
        <p style={{ color: '#3a3a3a', fontSize: 14 }}>
          Implementaciones reales en producción para clientes de Latinoamérica y proyectos personales.
        </p>
      </RevealDiv>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: 18,
      }}>
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

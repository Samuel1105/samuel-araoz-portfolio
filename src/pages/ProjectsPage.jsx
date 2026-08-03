import { useState } from 'react'
import SectionWrapper from '../components/ui/SectionWrapper'
import SectionLabel   from '../components/ui/SectionLabel'
import RevealDiv      from '../components/ui/RevealDiv'
import ProjectCard    from '../components/Projects/ProjectCard'
import projects       from '../data/projects.json'

// Categorías únicas extraídas del JSON automáticamente
const ALL = 'Todos'
const categories = [ALL, ...Array.from(new Set(projects.map(p => p.category)))]

export default function ProjectsPage() {
  const [active, setActive] = useState(ALL)

  const filtered = active === ALL
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <SectionWrapper id="projects">
      <RevealDiv style={{ marginBottom: 52 }}>
        <SectionLabel number="03" text="Proyectos" />
        <h2 className="syne" style={{ fontSize: 'clamp(30px,4.5vw,52px)', fontWeight: 800, marginTop: 8, marginBottom: 14 }}>
          Lo que he construido
        </h2>
        <p style={{ color: '#adadad', fontSize: 15, marginBottom: 36 }}>
          Implementaciones en producción, proyectos personales y trabajos universitarios.
        </p>

        {/* Filtros por categoría */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '7px 18px',
                borderRadius: 8,
                border: '1px solid',
                fontSize: 12,
                fontFamily: "'Outfit', sans-serif",
                cursor: 'pointer',
                transition: 'all .2s ease',
                fontWeight: active === cat ? 600 : 400,
                background:    active === cat ? '#f97316'  : 'transparent',
                borderColor:   active === cat ? '#f97316'  : '#3a3a3a',
                color:         active === cat ? '#fff'     : '#b0b0b0',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </RevealDiv>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
        gap: 20,
      }}>
        {filtered.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  )
}

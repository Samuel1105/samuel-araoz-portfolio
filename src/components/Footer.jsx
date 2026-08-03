import { Link } from 'react-router-dom'
import personal from '../data/personal.json'

export default function Footer() {
  const year = new Date().getFullYear()

  const links = [
    { label: 'Sobre mí',    to: '/sobre-mi'    },
    { label: 'Experiencia', to: '/experiencia' },
    { label: 'Proyectos',   to: '/proyectos'   },
    { label: 'Habilidades', to: '/habilidades' },
    { label: 'Contacto',    to: '/contacto'    },
  ]

  return (
    <footer style={{
      borderTop: '1px solid #262626',
      padding: '48px 64px 36px',
      background: '#060606',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 32, marginBottom: 40 }}>

          {/* Logo + tagline */}
          <div>
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 1, marginBottom: 10 }}>
              <span className="syne" style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>S</span>
              <span className="syne" style={{ fontSize: 20, fontWeight: 800, color: '#f97316' }}>.</span>
              <span className="syne" style={{ fontSize: 20, fontWeight: 800, color: '#fff' }}>Araoz</span>
            </Link>
            <p style={{ fontSize: 13, color: '#a3a3a3', maxWidth: 260, lineHeight: 1.7 }}>
              Full Stack Developer & Odoo Specialist.<br />
              Cochabamba, Bolivia.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
            {links.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                style={{
                  color: '#adadad',
                  fontSize: 13,
                  textDecoration: 'none',
                  transition: 'color .2s',
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={e => e.currentTarget.style.color = '#f97316'}
                onMouseLeave={e => e.currentTarget.style.color = '#adadad'}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Contacto rápido */}
          <div>
            <div style={{ fontSize: 10, color: '#f97316', letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 700 }}>
              Contacto
            </div>
            <a href={`mailto:${personal.email}`}
              style={{ display: 'block', color: '#aaa', fontSize: 13, textDecoration: 'none', marginBottom: 6, transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#f97316'}
              onMouseLeave={e => e.currentTarget.style.color = '#aaa'}
            >
              {personal.email}
            </a>
            <a href={`https://wa.me/${personal.whatsapp}`} target="_blank" rel="noreferrer"
              style={{ display: 'block', color: '#aaa', fontSize: 13, textDecoration: 'none', transition: 'color .2s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#22c55e'}
              onMouseLeave={e => e.currentTarget.style.color = '#aaa'}
            >
              {personal.phone}
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div style={{
          paddingTop: 24, borderTop: '1px solid #242424',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
        }}>
          <span style={{ fontSize: 12, color: '#9a9a9a' }}>
            © {year} {personal.name} · Todos los derechos reservados
          </span>
          <span style={{ fontSize: 12, color: '#6b6b6b' }}>
            Hecho con React + Vite · Vercel
          </span>
        </div>
      </div>
    </footer>
  )
}

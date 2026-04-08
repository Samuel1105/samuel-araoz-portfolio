import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar({ isHome }) {
  const [scrollY, setScrollY] = useState(0)
  const location  = useLocation()
  const navigate  = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const solid = !isHome || scrollY > 70

  const links = [
    { label: 'Sobre mí',    to: '/sobre-mi'    },
    { label: 'Experiencia', to: '/experiencia' },
    { label: 'Proyectos',   to: '/proyectos'   },
    { label: 'Habilidades', to: '/habilidades' },
    { label: 'Contacto',    to: '/contacto'    },
  ]

  const isActive = (to) => location.pathname === to

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '22px 64px',
      background: solid ? 'rgba(6,6,6,.97)' : 'transparent',
      backdropFilter: solid ? 'blur(24px)' : 'none',
      borderBottom: solid ? '1px solid #161616' : 'none',
      transition: 'all .4s ease',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>

      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 1 }}>
        <span className="syne" style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>S</span>
        <span className="syne" style={{ fontSize: 22, fontWeight: 800, color: '#f97316' }}>.</span>
        <span className="syne" style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>Araoz</span>
      </Link>

      <div className="desktop-nav" style={{ display: 'flex', gap: 40 }}>
        {links.map(({ label, to }) => (
          <Link
            key={to}
            to={to}
            className="nav-link"
            style={{ color: isActive(to) ? '#f97316' : undefined, textDecoration: 'none' }}
          >
            {label}
          </Link>
        ))}
      </div>

      <button
        className="btn-primary"
        onClick={() => navigate('/contacto')}
        style={{ padding: '10px 22px', fontSize: 12 }}
      >
        Hablemos
      </button>
    </nav>
  )
}

import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import personal from '../data/personal.json'

export default function Navbar({ isHome }) {
  const [scrollY, setScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const location  = useLocation()
  const navigate  = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Cierra el menú móvil al cambiar de ruta
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  // Bloquea el scroll del body mientras el menú móvil está abierto
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const solid = !isHome || scrollY > 70 || menuOpen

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
      padding: '20px 64px',
      background: solid ? 'rgba(6,6,6,.97)' : 'transparent',
      backdropFilter: solid ? 'blur(24px)' : 'none',
      borderBottom: solid ? '1px solid #242424' : '1px solid transparent',
      transition: 'background .4s ease, border-color .4s ease',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    }}>

      <Link
        to="/"
        style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: 1, zIndex: 1201 }}
        onClick={() => setMenuOpen(false)}
      >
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
        className="btn-primary desktop-nav"
        onClick={() => navigate('/contacto')}
        style={{ padding: '10px 22px', fontSize: 12 }}
      >
        Hablemos
      </button>

      {/* Botón hamburguesa — solo visible en móvil */}
      <button
        className="mobile-nav-toggle"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(v => !v)}
        style={{
          display: 'none', width: 36, height: 36, flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', gap: 6,
          background: 'transparent', border: 'none', cursor: 'pointer',
          zIndex: 1201, position: 'relative',
        }}
      >
        <span style={{
          width: 22, height: 2, background: '#fff', borderRadius: 2,
          transition: 'transform .3s ease, opacity .3s ease',
          transform: menuOpen ? 'translateY(4px) rotate(45deg)' : 'none',
        }} />
        <span style={{
          width: 22, height: 2, background: '#fff', borderRadius: 2,
          transition: 'opacity .3s ease',
          opacity: menuOpen ? 0 : 1,
        }} />
        <span style={{
          width: 22, height: 2, background: '#fff', borderRadius: 2,
          transition: 'transform .3s ease, opacity .3s ease',
          transform: menuOpen ? 'translateY(-8px) rotate(-45deg)' : 'none',
        }} />
      </button>

      {/* Panel de navegación móvil */}
      <div
        className="mobile-nav-panel"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(6,6,6,.99)', backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center', gap: 36,
          zIndex: 1200,
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? 'visible' : 'hidden',
          transition: 'opacity .35s ease, visibility .35s ease',
        }}
      >
        {links.map(({ label, to }, i) => (
          <Link
            key={to}
            to={to}
            className="syne"
            style={{
              fontSize: 28, fontWeight: 700, textDecoration: 'none',
              color: isActive(to) ? '#f97316' : '#fff',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(14px)',
              transition: `opacity .4s ease ${i * 0.05}s, transform .4s ease ${i * 0.05}s`,
            }}
          >
            {label}
          </Link>
        ))}
        <a href={`mailto:${personal.email}`} className="btn-primary" style={{ marginTop: 12 }}>
          Hablemos
        </a>
      </div>
    </nav>
  )
}
